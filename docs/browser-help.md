# The browser and MDM aren't connected

[← Back to docs index](README.md)

When the browser can't hand a download to MDM, it keeps the download itself, so nothing is lost. The extension's toolbar button then shows a red **!**. Click it to see what's wrong, then **How to fix it** brings you to the matching section below.

To check MDM's side, open **Options → General** in MDM and click **Test browser integration...**. It checks that browser integration is on, that this is the installed copy, that the browsers can find MDM, and which browsers' extension has connected; **How to fix it** opens the section for the first that fails.

<a id="not-installed"></a>

## MDM isn't installed, or browser integration isn't set up
The browser can't find the small helper program it talks to. It is registered when MDM is installed.

1. Install MDM with the setup from [the download page](https://github.com/sspotter/MazeDownloadManager-releases/releases/latest), and keep **Set up browser integration** ticked.
2. Already installed? Open MDM, then **Options → General → Test browser integration**, and click **Set it up** if it offers to.
3. The portable copy can't be connected: it writes nothing outside its own folder. Use the installed copy for browser integration. See [Portable mode](portable.md).
4. **Started MDM from inside a zip?** WinRAR, 7-Zip and Windows itself run a program from inside a zip by unpacking it to a temporary folder, which they delete afterwards. A copy run that way can't be connected (**Test browser integration** says **This copy runs from a temporary folder that will be deleted**): unzip it to a folder of its own first. Older versions of MDM did set browser integration up from there, and left the browsers looking for a copy that was gone (**The browsers are set up for a copy that is gone**). Start your installed MDM, up to date, once: it takes browser integration back by itself.
5. **Edge (or another browser) says "Specified native messaging host not found", though the registry entry looks right?** On 64-bit Windows the browsers read the registry's 32-bit part (`HKLM\Software\WOW6432Node\…`) before the entry you find under `HKLM\Software\…`, and take the first one there, even one that leads to a copy that is gone. **Test browser integration** says **An older registry entry is in the way**, with that entry: click **Set it up** to give your account an entry of its own, which the browsers read before it. MDM also does that by itself at its start when that entry leads nowhere, and its setup for everyone removes it.
6. On Linux and macOS, MDM sets browser integration up itself each time it starts: start MDM once. **Test browser integration** says what went wrong if it couldn't, such as **The helper program the browsers start is missing**: **Set it up** puts it back.
7. Restart the browser after setting it up.
8. **Zen, Helium, Brave Origin or another browser built on Firefox or Chromium, as your only browser on Linux or macOS?** Older versions of MDM set browser integration up only for the browsers they knew; the current one also knows Brave Origin and the Beta, Dev and Nightly versions of Brave, Chrome and Edge. Update MDM and start it once.
9. **The AppImage on Linux:** the AppImage's files are gone once it quits, so MDM keeps a copy of its helper program in its data folder (`~/.local/share/misterdownloadmanager/browser-host`) and points the browsers there. Start MDM once after moving or renaming the AppImage, or after an AppImage manager (Gear Lever, AppImageLauncher and the like) moved it, so the helper knows where to start it from.
10. **Zen on Windows:** Zen 1.21.15b and later have a bug of their own that keeps add-ons from reaching their helper program ([zen-browser/desktop#15432](https://github.com/zen-browser/desktop/issues/15432)), with any add-on that uses one. Until Zen fixes it, Zen 1.21.14b works.

<a id="not-running"></a>

## MDM didn't start in time
When MDM isn't running, the browser starts it for each download and waits for it. It waited about 20 seconds this time and gave up.

- Start MDM yourself and try the download again.
- A first start, a slow disk, or an antivirus scanning MDM can take that long. Next time it is usually quick.
- With a VPN or proxy program, allow connections to `127.0.0.1` (your own computer): the browser's helper reaches MDM through one.
- If MDM never opens, see [The setup or MDM won't start](troubleshooting.md).

<a id="host-failed"></a>

## The connection to MDM failed
The browser started MDM's helper, but it stopped before answering. Security software is the usual cause.

- Allow `mazedownloadmanager-nmhost.exe` (in MDM's folder) in your antivirus or anti-malware program.
- Reinstall MDM to restore its files.
- On Linux, with Firefox or Chromium installed as a Snap, see [Flatpak and Snap browsers](#linux-sandbox).
- Uninstalled MDM on Linux? The .deb and .rpm take their browser files with them; the AppImage's and the tar.gz's stay in your home folder: [remove them](getting-started.md#uninstall-linux), and the extension too.

<a id="forbidden"></a>

## MDM doesn't accept this copy of the extension
MDM's helper serves only its own extension. The browser says this copy isn't one it knows.

- **Two copies installed?** Open the browser's extensions page (`chrome://extensions`, `edge://extensions`, `brave://extensions`) and keep only one **MazeDownloadManager**.
- **A copy from elsewhere?** Remove it and add the extension as MDM's **Add MazeDownloadManager to your browser** window shows (see [Browser integration](browser-integration.md)).
- **An older MDM?** Update MDM: a newer extension may have an ID an old helper doesn't know.

<a id="update-app"></a>

## The extension is newer than MDM
Downloads still work, but some of the extension's features need a newer MDM. Update it with **Help → Check for updates...** in MDM.

**Version 1.6.4 or older?** It can't update itself: download the `-setup.exe` file from [the latest release](https://github.com/sspotter/MazeDownloadManager-releases/releases/latest) and run it over the installed copy. Your downloads and settings stay. From 1.6.5 on, MDM updates itself.

If MDM says it's up to date, there's nothing for you to do: everything keeps working, and the message goes away with the next version of MDM.

<a id="too-large"></a>

## A download's details were too large
A download carries its site's cookies (and a form's data) to MDM. A few sites set so many that together they exceed what MDM accepts from the browser (1 MB). The browser kept this one. Signing out and back in to the site usually trims them.

**Download all links** and **Download selected links** send a long list of links in parts of up to 1 MB, so a page with tens of thousands of links reaches Link grabber whole. A single link longer than that, which no server takes, can't be sent: it is left out, the others still reach Link grabber, and this page opens to say so. When a site's cookies alone fill the 1 MB, no link can go with them: sign out and back in to the site, as above.

<a id="image-as"></a>

## Download image or Download image as did nothing on a page
**Download image as** needs the newest MazeDownloadManager on this computer: update it, and in the extension's **Settings** send downloads to this computer. A picture written into the page itself has no address, so MDM can't download it: save it with the browser, or use **Copy image as PNG**.

**Copy image as PNG** works only on pages with `https`, with the page in front, and browsers allow it only for a few seconds after your right-click. When MDM says the browser didn't allow it, click the page and try again. More in [Pictures: Download image as](browser-integration.md#pictures-download-image-as).

<a id="page-as"></a>

## Download page as did nothing on a page
Browsers let no extension read their own pages (settings, a new tab), their extension store, or a PDF they show: save those with the browser. On other pages, reload the page and try again.

**Download page as** needs the newest MazeDownloadManager on this computer: update it, and in the extension's **Settings** send downloads to this computer. More in [Pages: Download page as](browser-integration.md#pages-download-page-as).

<a id="options"></a>

## Downloads stay with the browser although MDM is connected
The extension is connected, but MDM's own settings leave this download to the browser. Check, in MDM:

1. **Options → General → Use advanced browser integration** is on, and your browser is ticked under **Capture downloads from the following browsers**.
2. The file's type is listed in **Options → File types**.
3. The site isn't in **Don't start downloading automatically from the following sites**, nor the address in **Don't start downloading automatically from the following addresses**.
4. The file isn't smaller than **Don't take files smaller than** in **Options → File types**.
5. For a `.torrent` file: **Open magnet links and .torrent files with MazeDownloadManager** (or **Save .torrent links as a normal download**) is on in **Tasks → Torrent settings**.

Also check the extension's toolbar button: with **Take downloads from this browser** off, everything stays with the browser.

<a id="opened"></a>

## The browser opens PDFs and music instead of sending them
MDM also takes the file types the browser would show or play itself (a PDF, an MP3, also in a frame of a page), when they're listed in **Options → File types** and **Also take files the browser would open** is ticked in **Options → General → Keys...**. This needs a Chromium browser (Chrome, Edge, Brave, Opera, Vivaldi) version 128 or later, or Firefox. Sites in MDM's excluded sites keep opening them in the browser. Hold **Alt** (**Option** on a Mac) while clicking a link to leave it to the browser: the extension follows it as a plain click does (the browser opens or downloads it, and a site's bot check runs in the tab first), instead of the browser's own Alt+click, which saves the link without opening it in Chromium browsers and Safari.

<a id="store-youtube"></a>

## No Download video button on YouTube in Chrome, Edge or Brave
The copy of the extension from the Chrome Web Store showed no **Download video** button on YouTube before version 0.5.1. From 0.5.1 it shows it. Your browser updates extensions by itself; to get it sooner, open its extensions page and update them there.

You can always save a video without the button: in MDM, open **Tasks → Download video from a page** and paste the video's address.

<a id="site-access"></a>

## The extension can't read this site
In Chrome, Edge and Brave you can limit an extension to some sites (right-click its toolbar button → **This can read and change site data**). On a site it may not read, the extension can't pass your sign-in on, so it leaves the download to the browser. Choose **On all sites** to let MDM take downloads everywhere.

<a id="loaded-by-hand"></a>

## The popup says this copy was loaded by hand
A copy loaded with **Load unpacked** (Chrome, Edge, Brave, Opera, Vivaldi) or **Load Temporary Add-on** (Firefox) doesn't update itself, and its toolbar button's popup says so. MazeDownloadManager's extension isn't in the browsers' stores yet (the one named Mister Download Manager there is the original program's), so this is normal. To bring it up to date:

1. Download the `-extension.zip` file from [the latest release](https://github.com/sspotter/MazeDownloadManager-releases/releases/latest).
2. Unzip it over the folder you loaded the extension from.
3. On the browser's extensions page (`chrome://extensions`, `edge://extensions`...), click the extension's reload button.

<a id="firefox-temporary"></a>

## Firefox forgets the extension after a restart
An add-on loaded with **Load Temporary Add-on** (from `about:debugging`) is removed when Firefox closes. The add-on isn't on addons.mozilla.org yet, so add it again after each restart: see [the steps](guide-catch-browser-downloads.md#in-firefox).

<a id="linux-sandbox"></a>

## Linux: Flatpak and Snap browsers
Browsers installed as a Flatpak or a Snap run in a sandbox, which decides whether they can reach MDM.

- **Firefox as a Snap** (Ubuntu's own Firefox) reaches MDM through the desktop, which reads the browser files in your home folder and those the .deb or .rpm installs for everyone. The first time the extension calls MDM, the desktop asks **Allow Firefox to start WebExtension backend?** for MazeDownloadManager: choose **Allow**. After **Don't allow**, the extension says the connection failed and the desktop doesn't ask again; to be asked again, run this in a terminal, then use the extension again:

  `gdbus call --session --dest org.freedesktop.impl.portal.PermissionStore --object-path /org/freedesktop/impl/portal/PermissionStore --method org.freedesktop.impl.portal.PermissionStore.Delete webextensions com.misterdownloadmanager.host`
- **Chromium as a Snap** (Ubuntu's Chromium) starts MDM's helper inside its sandbox, where it can't reach MDM, so MDM doesn't list it in **Add MazeDownloadManager to your browser**. Use Firefox, or Google Chrome from its own `.deb`.
- **Flatpak browsers** (such as Zen's `app.zen_browser.zen`) can't start MDM's helper, so MDM doesn't list them either. Install the browser from your distribution's packages (or the browser maker's own `.deb`, `.rpm`, tarball or AppImage) to use browser integration.

## Next steps

- [Browser integration →](browser-integration.md)
- [Troubleshooting →](troubleshooting.md)
- [Back to the docs index →](README.md)
