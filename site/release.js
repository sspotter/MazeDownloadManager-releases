// Fills this page in with the latest release from GitHub. The page works without it: every button
// already leads to the release page, and stays that way if GitHub doesn't answer.
(async () => {
  const REPO = "sspotter/MazeDownloadManager-releases";
  const FROM = `https://github.com/${REPO}/releases/download/`;
  const ENDS = { setup: "-setup.exe", portable: "-portable.zip", x64: "-x64.zip", extension: "-extension.zip", apk: "-android-arm64-v8a.apk", source: "-source.zip" };
  const $ = (s, el = document) => el.querySelector(s);
  const size = (n) => (n >= 1e6 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.ceil(n / 1024)} KB`);
  // GitHub's answer; when it is busy (60 questions an hour for one internet address), the copy the
  // last deployment left beside this page (.github/workflows/pages.yml).
  const ask = async (url) => {
    const answer = await fetch(url, { signal: AbortSignal.timeout(7000) });
    if (!answer.ok) throw new Error(answer.status);
    const release = await answer.json();
    if (!release || !Array.isArray(release.assets)) throw new Error("no files");
    return release;
  };
  let r;
  try {
    r = await ask(`https://api.github.com/repos/${REPO}/releases/latest`).catch(() => ask("release.json"));
  } catch {
    $("#trouble").textContent = "GitHub didn't send the file list just now. The buttons still work: they open the release page.";
    return;
  }
  let found = 0;
  for (const row of document.querySelectorAll("[data-file]")) {
    const kind = row.dataset.file;
    const a = r.assets.find((x) => x && typeof x.name === "string" && x.name.endsWith(ENDS[kind]) &&
      typeof x.browser_download_url === "string" && x.browser_download_url.startsWith(FROM));
    if (!a) continue;
    found++;
    // The Android app: shown from the first release that has it.
    row.hidden = false;
    $("a", row).href = a.browser_download_url;
    if (a.size > 0) $(".size", row).textContent = kind === "setup" ? `${a.name}, ${size(a.size)}` : size(a.size);
    const sum = /^sha256:([0-9a-f]{64})$/i.exec(a.digest || "");
    if (sum) $(".hash", row).textContent = `SHA-256 ${sum[1]}`;
  }
  const v = /^v?(\d+(?:\.\d+)+)$/.exec(r.tag_name || "");
  const day = new Date(r.published_at);
  if (found && v) {
    $("#version").textContent = `Version ${v[1]}`;
    if (!isNaN(day)) $("#day").textContent = `Released ${day.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. `;
  }
})();
