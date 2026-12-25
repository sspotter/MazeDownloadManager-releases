# MDM on Android

[← Back to docs index](README.md)

MDM runs on Android phones and tablets (Android 8.0 or later) with the same
download engine as on a computer and an interface laid out for a finger.

## Get it

From version 1.6.7, each release on the [Releases](https://github.com/sspotter/MazeDownloadManager-releases/releases)
page has one Android file, `...-android-arm64-v8a.apk`, for phones and tablets with a 64-bit ARM
processor (most since 2017).

Open the file on the phone and let Android install it. The APK is the **full edition**. A
**Google Play edition** is coming to Google Play; it never downloads from YouTube or its video
servers, and never updates its helper programs by itself (the store updates the app). Everything
else is the same. How the computer treats the two editions when you send a download:
[Control MDM from your phone](remote-control.md#editions).

## Update it

**Settings → About → Check for updates** says when there is a new version and what is new in it.
**Update now** downloads it, checks it against the release's signed list and opens Android's
installer, which asks you to confirm. The first time, Android also asks you to allow installs from
MDM: allow it, go back and choose **Update now** again (the file isn't downloaded twice). Your downloads and settings stay. **Check for updates at every start**, on the same page, lets
MDM look by itself.

## What is there

- **Home**, the dashboard: the speed of everything running with **Pause all**, four counts that
  open the downloads they count (**Downloading**, **Unfinished**, **Finished**, **Failed**), the
  free space where downloads are saved, the connection (metered or not) and when the next
  scheduled queue starts.
- **Downloads**: the list with each file's type, name, source, progress and its own Pause, Resume
  or folder button. **Add link** rises from the bottom with the address, **Paste**, the file name
  and where it goes. A long press picks several downloads. Deleting can be undone.
- **Download video** lists a video's qualities and sounds, as on the computer
  ([Video downloads](video.md)). A site that needs you signed in works from the phone's browser.
- **Convert to MP3**: long-press a finished video, open the menu and choose a quality. The MP3 goes to
  the Music folder and the video stays ([Convert to MP3](download-list.md#convert-to-mp3)).
- **Why is it slow?** on a download's page says what holds it back and what may help.
- **Torrents**: magnet links and `.torrent` files, with their files shown by folder.
- **Queues** and the **Scheduler**: a scheduled queue starts even while MDM is closed.
- **Browser**: MDM's own web browser, with tabs, private tabs and an ad and tracker blocker
  ([The browser on Android](android-browser.md)).
- **Settings**: every setting as a phone page, in the light or dark look the phone is set to, with **Export and import settings** ([Options](options.md#export-and-import-settings)).
- **My PC** (in **Settings**): connect the phone to MDM on your PC, send it links, see its
  downloads, pause and start them, and get downloads from it ([below](#connect-it-to-your-pc)).

Downloads go on in the background. The notification says how they are going ("2 downloading,
1.25 MB/sec") and has **Stop All**; each finished or failed download gets one that says what
happened. **Back** on the list sends MDM to the background, as Android's apps do. TalkBack reads
the screens.

## Connect it to your PC

1. On the PC, click **Phone** in MDM's toolbar and follow its steps: it shows a code.
2. On the phone, on the same Wi-Fi, open **Settings → My PC** and tap the PC's name. If it isn't
   listed, tap **Type an address** and type the one the PC shows.
3. Type the code and tap **Connect**.

Then, in **My PC**:

- **Send a link to this PC**: the PC downloads it.
- **This PC's downloads**: its list; tap one to pause or start it. The phone can't remove the PC's
  downloads.
- **Get downloads from this PC**: on the PC, right-click a download, then **Send to** and the
  phone's name. It works while MDM is open on the phone, on the same Wi-Fi.
- **Disconnect**: the phone and the PC forget each other.

To send a download that is in the phone's list, open its menu, then **Send to**.

## Links shared to MDM

In any app, **Share** a link and choose MDM: its **Add link** sheet opens with the address filled in.
MDM can also be the phone's browser (see [The browser on Android](android-browser.md)).

## Build it yourself

The app's source and how to build it are in android/README.md.
