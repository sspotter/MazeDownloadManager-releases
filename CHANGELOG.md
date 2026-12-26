# Changelog

Each release's notes on GitHub come from its section here (`## [X.Y.Z]`, see
`.github/workflows/release.yml`).

## [1.7.0] - 2026-12-26

### Added

- **Six more things for your AI assistant:** wait until downloads finish, find one by a question or the words inside it, look into a ZIP, read your statistics, send a download, a link or a note to your phone, and sort by your own rules. A sorting is shown first and nothing moves until you agree.
- **Play on TV:** a downloaded video plays on a Chromecast or a TV in your home (DLNA), with its subtitles where the TV can show them.
- **Travel pack:** choose videos and the space you have; MDM makes them smaller for the phone and sends them there.
- **My year:** a card with what you downloaded in a year, made on your PC from its own statistics, to keep as a picture.
- **Cut a clip:** take a part of a downloaded video, small enough for a chat if you like, with its subtitles, and send it to your phone or keep it in the list.
- **A copy of the browser extension**: "Add the extension" can save the extension as a zip, or unpack it in a folder of your choice, ready for the browser's "Load unpacked". It works without the internet and always matches the installed version. Each release also has it as `extension.zip`.
- **Sorting rules:** finished downloads can move to a folder and take a new name by type, name and site. MDM shows what would move first, never replaces a file, and the last sorting can be undone.
- **Library:** films, series, courses, books and music among your downloads, with covers and what you began. A course shows its lessons, your progress and notes with their time.
- **Find in my downloads:** ask in plain words ("video bigger than 1 GB from last week"), and, if you turn it on, search the text inside documents, archives, subtitles and scanned pictures. It all happens on your PC, and one button forgets the texts kept for it.
- **Watching:** MDM looks at a page now and then and tells you when it has a new file, when its text changes or when an address works again. It downloads nothing by itself.
- **Page to e-book:** an article, or a story with all its chapters, as an EPUB with pictures and contents, without menus and advertisements.
- **Copies of the same video:** finds videos downloaded twice by title and length, and shows the best of each. The others are deleted only when you say so.
- **Preview** in Download File Info plays the first minute of a video before you download it.
- **Night plan:** big files saved for later or waiting in a queue download in the hours you choose, with a chart of how fast each hour was in the last 60 days. It can wake the computer. What you start by hand never waits.
- **Scan:** photograph a paper with the phone; MDM cuts it out, straightens it and sends the pages to the PC as one PDF. A QR code is read instead.
- **Phone in File Explorer (Windows):** the phone's photos and downloads open as a folder on the PC, to look at and copy. Windows copies files up to about 50 MB this way.
- **Download on the PC:** the phone's Add a link sheet can give the download to your PC, with or without your login on that site. The login of banks, mail, accounts and password managers is never sent.
- **Photo backup:** the phone copies its new photos and videos to your PC while MDM is open on it, into a folder for each month, and can then offer to free the space. The PC can let phones in for it at an hour you choose.
- **Guest drop:** a visitor scans a code and sends you files from their phone's browser, with no app. The code works once, for five minutes, you accept each file, and they see nothing else of your PC. The files go to `Downloads\From guests`.
- **Answer from the phone:** the questions MDM waits with (start this download, try a failed one again, accept a guest's file) can be answered on a connected phone, if you allow it. Passwords and warnings about dangerous files stay on the PC.
- **The phone as a remote control:** volume, play and pause, lock, sleep and shut down, each allowed phone by phone (What my phones may do) and all off at first. Sleep and shut down can be cancelled for one minute.
- **Undo a delete:** a bar with Undo after each delete, and a list of the downloads deleted in the last 30 days, with their files when those would have gone to the Recycle Bin (Downloads → More tools → Deleted downloads). A file you delete for good is never kept.
- **Send to phone:** files, folders and links wait on the PC until the phone comes for them, each once (Downloads → More tools → Send to phone). On Windows a drop zone can appear at the edge of the screen while you drag something.
- **Android's Share menu asks where a link goes:** download it on the phone, download it on the PC, or keep it as a note there. Photos and other files shared to MDM go to the PC.
- **Share notes, files and folders between the PC and the phone.** Downloads → More tools → Shared with the phone: write a note or paste a link on either side, then copy it, save it as text, open it or download it on the other. Add files or whole folders on the PC and the phone copies them; send the phone's files and folders to `Downloads\From phone`. Nothing opens by itself, the phone can't change what the PC shares, and a note written while the PC is away goes as soon as it is back. A phone connected before this version needs allowing once.

### Changed

- **The phone's connection closes by itself** after 15 minutes without a phone using it, so nothing stays open all day. The Phone window opens it again.

## [1.6.8] - 2026-12-25

### Added

- **Why is it slow?**: a download's window says what holds it back, a speed limit, a failing or busy server or other downloads, and offers to change what may help. AI assistants and the command line can ask too, and change one download's connections or limit.
- **Convert to MP3**: right-click a finished video, on a computer or a phone, to save its sound as an MP3. The video is kept.
- **Phone in the toolbar**: connects a phone step by step (get the app, allow phones, type the
  code), then lists the phones connected; the button counts them. An iPhone, or a phone without
  the app, connects with its browser.
- **My PC on the phone**: **Settings → My PC** in the Android app connects it to MDM on your PC
  with one code. Then the phone sends the PC links, sees its downloads, pauses and starts them,
  and gets the downloads the PC sends it.

### Changed

- **The publisher is Mazedm**: Windows shows that name in **Installed apps** and in the details of
  MDM's programs.

### Fixed

- **Delete with files keeps another download's file**: two rows that point at one file no longer
  lose it when one of them is deleted with its file.
- **Long downloads keep their session's cookies**: a download that sees many short-lived cookies
  no longer stops accepting new ones after the first thousand; expired and removed ones make room.

### Security

- **Android: a web page's link can't hand out MDM's private files**: a link in MDM's browser that
  opens another app now loses the launch flags and file addresses a page wrote into it, and MDM
  gives other apps access to files on shared storage only (not to its own private data); a file
  shared to MDM must be a content address of another app.
- **Download pages: only web addresses are opened**: "Open page" and "Refresh download address"
  open a download's page only when it is an http or https address, so a page address saved in a
  list can't hand a file or another program's link to the system.
- **Torrent trackers: more network addresses refused**: tracker addresses in 6to4, Teredo,
  local-use NAT64 and site-local ranges are checked like the others, and the answers of debrid
  services and the sizes of remote archives are bounded.
- **Compressed downloads: stopped before they fill the disk**: a download sent with a content
  coding (gzip, brotli, zstd) that expands far beyond its size now stops when the disk is nearly
  full, and Stop is heard while it expands.
- **Archives: no program run from a relative PATH folder**: looking for 7-Zip or HatchZip, MDM
  skips empty and relative entries of the PATH, so a program left in the folder MDM happens to
  run in is never taken for them.
- **Downloads: no password in the resume file**: an address with a password no longer saves it
  in the `.mdm.json` file next to the download; it is given again when the download resumes.
- **FTP: line breaks in an address are refused**: a user name, password or path with an encoded
  line break no longer reaches the server as a command.
- **Send to device: pairing proofs given in a safer order**: the device showing the code now
  proves it holds the key only after the other one has, so the code can't be tested offline from
  one request. Both devices must be on this release to pair.
- **Browser extension: no looking at your network for a page**: a web page can no longer make
  the extension fetch an address on your computer or local network (a router's page, a local
  service) when it looks at the videos a page plays; the video button's file address is held to
  the same rule.
- **Click'n'Load: one site, one share**: a page that posts from many sub-domains of one site is
  counted, queued and allowed to bring MDM's window up as that one site, with a limit on all
  sites together, so it can't crowd out the questions about other sites.
- **Magnet links and .torrent files: only the link is read**: a link or file handed to MDM by
  the system (a magnet or .torrent association) no longer lets the rest of the command line set
  an address, folder or name; and the channel's token now comes from the system's random numbers.
- **Crash relay and lab server: stricter limits**: the relay stops reading a report at its size
  limit even when none was announced, and the lab server's file route refuses names that start
  with a separator.
- **Crash reports: no logins or tokens from addresses in the log**: the log lines a crash report
  carries lose the login and the query of any web address, and your home folder is hidden
  whatever its letter case.
- **Pairing two MDMs is safer**: the last step of a pairing goes only to the device that just
  proved it knows the code.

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
