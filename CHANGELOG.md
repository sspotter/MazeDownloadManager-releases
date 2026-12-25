# Changelog

Each release's notes on GitHub come from its section here (`## [X.Y.Z]`, see
`.github/workflows/release.yml`).

## [1.6.7] - 2026-12-25

### Added

- **The Android app updates itself**: **Settings → About → Check for updates → Update now** downloads
  the new version, checks it and opens Android's installer. It can also look by itself at every
  start, and each release now has the Android app's file.
- **Download from a terminal, or by asking an AI assistant**: `mdm`, a space and a link puts a
  download in MDM's own list, starting MDM if it isn't running, and says its number. `--wait` shows
  the progress until it ends, `mdm status` lists the downloads as a table (`--watch` keeps it
  current), and a text file of links goes in at once, together in one folder. Videos ask which
  quality, playlists which videos. An AI assistant can do the same through MDM's MCP server, which
  now says what really became of each download, takes many links, lists a page's files and a
  playlist's videos, limits the speed, starts a queue at a time and retries failed downloads.
  **Options → Remote → Command line and agents...** turns the `mdm` command on, copies what connects
  an assistant, and says what programs may do: only add (the default), also control the list, or
  also delete files. Programs that deleted files through the automation API before need that last
  tick now.
- **Open MazeDownloadManager**, a button in **Download episodes** while the episodes are added,
  brings up the main window with their downloads.

### Changed

- **Everything new since 1.6.4 is translated**: 83 of MDM's 86 languages have every text again.
  Quechua, Māori and Cherokee still show some of the new ones in English.

### Fixed

- **Open browser**, the button in the window that adds the extension to a browser, was in English
  in every language.

## [1.6.6] - 2026-12-24

### Added

- **Copy image as PNG, in the browser's right-click menu**: the picture on the clipboard, see-through
  parts included, without a download.
- **Download all images as, in the browser's right-click menu**: the page's pictures in Link
  grabber, each saved in its own type or as JPG, PNG, WebP or AVIF.
- **Download image as, in the browser's right-click menu**: save a picture as JPG, PNG, WebP, AVIF,
  GIF, BMP or ICO, whatever type the site uses, and a moving GIF or WebP also as a WebM or MP4
  video. **Choices...** also sets its width, quality, background, icon sizes, name and folder, with
  a preview. The type you picked last is one click away, and **Download image** saves it as it is.
- **Download page as, in the browser's right-click menu**: save the page you see, signed in or not,
  as one HTML file, a ZIP, a PDF, a picture of the whole page or text, or a copy of the page and
  those it links to. **Choices...** sets what to keep. A selection, the page behind a link and a
  table (CSV or Excel) have commands of their own.
- **A site's volume, up to 600%, in the browser extension**: the toolbar button's popup has a
  volume slider for the page's videos and music, kept for each site; **Settings → Volume by site**
  lists the sites you changed. Players the browser would mute are left as they are, and the popup
  says why.

### Changed

- **Add the extension adds MazeDownloadManager's own**: the **Add MazeDownloadManager to your
  browser** window opens short steps for that browser, with buttons that open it and copy the
  address and the folder to paste. It no longer opens the original program's page in the browser's
  store, and the setup no longer has Chrome offer that program's extension.

## [1.6.5] - 2026-12-23

### Added

- **MazeDownloadManager updates itself**: it looks for a new version shortly after it starts and once
  a day, shows what is new, and **Update now** downloads it, checks that it is signed by
  MazeDownloadManager's own key, installs it and starts again. Your downloads and settings stay.
  Turn it off in **Help → Check for updates...**. Version 1.6.4 can't do this: install this one by
  hand once.

### Fixed

- **Help links open MazeDownloadManager's own pages**: **How to fix it** and **Help** in the browser
  extension, the app's Help menu, the privacy policy and the installer's help no longer lead to the
  original program's website. The extension no longer offers that program's copy in the Chrome Web
  Store or on addons.mozilla.org as an update of this one.

## [1.6.4] - 2026-12-23

### Added

- **Help: more answers in the words people search with** ([#556](https://github.com/anefzaoui/misterdownloadmanager/issues/556)):
  how to keep every category's folder inside one folder by setting General's, why a download went
  to another folder or the folder box is greyed, how to rename or move a download, and how to
  download many links at once, in [the how-to guides](docs/how-to.md).
- **Help: what a download's error means** ([#3154](https://github.com/anefzaoui/misterdownloadmanager/issues/3154)):
  403 Forbidden, 404 Not Found, an expired link, a busy server or a missing drive, each with what
  to do; and why a download starts before you click Start Download, which two windows a download
  opens, and one Download complete window for many downloads, in
  [the how-to guides](docs/how-to.md).
- **Help: more questions in the words people search with** ([#3154](https://github.com/anefzaoui/misterdownloadmanager/issues/3154)):
  sequential torrent downloads, a black or blank window, Google Drive, a whole FTP folder or
  "Index of" page, Instagram and Facebook videos, and Open folder's file manager on Linux, in
  [the how-to guides](docs/how-to.md); and that MDM's own
  motion stops while Windows' Animation effects are off, in
  [Keyboard shortcuts](docs/keyboard-shortcuts.md).
- **Download several episodes at once**: on a page that plays one episode of a show, the button
  over the video has **Episodes** beside it. It opens **Download episodes**: tick episodes one by
  one, by range ("3-8, 12") or all, choose one of the page's servers or keep the site's default,
  one quality, subtitled or dubbed where the site has both, and the file names. The server is
  tried on one episode first. Your browser then finds each video in a silent tab, just before it
  downloads; an episode the server doesn't have is taken from the page's other servers or skipped.

### Changed

- **MazeDownloadManager**: the app has a new name and a new icon, an M whose middle runs down into a
  download arrow, in the taskbar, the notification area, the installer and the browser extension.
  Its programs are now `mazedownloadmanager.exe` and its helpers. Installing it over Mister Download
  Manager keeps the download list, the settings and the browser connection. It doesn't look for new
  versions by itself.

### Fixed

- **YouTube: a Look up that fails on an outdated system yt-dlp says so and offers MDM's own copy**
  ([#2973](https://github.com/anefzaoui/misterdownloadmanager/issues/2973)): YouTube's
  `"The page needs to be reloaded"` error (returned to outdated yt-dlp releases with signed-in
  browser cookies) is now recognised as an out-of-date yt-dlp failure, so MDM's own copy updates
  automatically. When MDM ran a system-installed yt-dlp (which MDM never updates automatically)
  and a Look up fails with an outdated-yt-dlp error, **Download video** now explains why and offers
  **Use MDM's own copy** (looking the page up again once it is installed), and the browser's video
  menu shows the same note with its help link.
- **Chinese: the extension's "Take downloads from this browser" switch no longer reads backwards**
  ([#3305](https://github.com/anefzaoui/misterdownloadmanager/issues/3305)): the Simplified
  (`从此浏览器接管下载任务`) and Traditional (`從此瀏覽器接管下載`) texts began with `从此`/`從此`,
  which Chinese also reads as the adverb "from now on", so `从此` + 「浏览器接管下载任务」 parsed as
  "from now on the browser takes the downloads" — the opposite of the switch. They now read
  `接管此浏览器的下载任务` and `接管此瀏覽器的下載`.
- **The Statistics window, torrents, the link grabber and the delete options now appear in your language** ([#3256](https://github.com/anefzaoui/misterdownloadmanager/issues/3256)):
  the texts added for 0.6 were still in English in every language. They are translated now (machine translations, marked for review).

### Security

- **Remote control: only addresses to download**: a paired phone, browser or MDM can add a web,
  FTP or magnet address, not a `file:` path or another program's link; and files handed over by
  another MDM must fit in the free space together with what its other handovers still have to
  write.
