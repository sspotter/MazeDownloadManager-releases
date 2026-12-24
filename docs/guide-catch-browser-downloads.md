# Tutorial: catch downloads from your browser

[← Back to docs index](README.md)

Set up the extension once, and every download link you click in Firefox, Chrome, Edge, Brave, Opera, Vivaldi or Helium goes to MDM.

## Before you start

On Windows, MDM must be installed with the setup, with **Set up browser integration (Chrome, Edge, Brave, Firefox)** ticked. It is ticked by default. If you're not sure, run the setup again. A portable copy can't do this. On Linux and macOS, start MDM once: it sets browser integration up itself.

MDM's **Add MazeDownloadManager to your browser** window, which opens at each start until a browser's extension has reached MDM, leads you through the steps below: **Add the extension** beside a browser opens them, with buttons that open the browser and copy what you paste.

Once it is set up, a download link goes like this:

<!-- steps -->

1. ![Download File Info in MDM for a file clicked in the browser](images/help/catch-file-info.webp)
   *Click a download link in the browser: Download File Info opens in MDM.*
2. ![The progress window of a download coming in over several connections](images/help/catch-progress.webp)
   *Start Download: the progress window shows it coming in.*
3. ![Download complete, with Open, Open with..., Open folder and Close](images/help/catch-complete.webp)
   *Download complete: Open the file, or Open folder.*

## In Chrome, Edge, Brave, Opera, Vivaldi or Helium

The extension comes with MDM. It isn't in the browsers' stores yet, and browsers don't let a program add one by itself, so you add it once per browser:

1. In MDM's **Add MazeDownloadManager to your browser** window, click **Add the extension** beside your browser, then **Open browser**. That also copies the address of the extensions page.
2. Click the browser's address bar, paste (**Ctrl+V**) and press **Enter**. Or type `chrome://extensions` yourself.
3. Turn on **Developer mode** on that page.
4. Click **Copy folder** in MDM, then **Load unpacked** in the browser.
5. Paste (**Ctrl+V**) into the folder box and choose that folder. It is `extension\chromium` inside MDM's folder: `%LOCALAPPDATA%\Programs\MazeDownloadManager\extension\chromium` if you installed MDM for yourself.
6. **MazeDownloadManager** appears. Make sure it is turned on.
7. Go to a web page and click a download link, for example a ZIP or an EXE: MDM opens **Download File Info**. Click **Start Download**.

You don't need to start MDM first: if it isn't running, it starts by itself. An update of MDM brings the extension's too: restart the browser after one.

Do you have **Mister Download Manager** from the Chrome Web Store? That is the original program's extension. Remove it, so that the browser doesn't run two.

## In Firefox

Firefox, Zen, LibreWolf and Waterfox keep an extension from outside their store only until they close: add it again after restarting the browser.

1. In MDM's **Add MazeDownloadManager to your browser** window, click **Add the extension** beside Firefox, then **Open browser**.
2. Click the address bar, paste (**Ctrl+V**) and press **Enter**. Or type `about:debugging#/runtime/this-firefox` yourself.
3. Click **Copy file** in MDM, then **Load Temporary Add-on...** in Firefox.
4. Paste (**Ctrl+V**) into the file name box and open that file: `mdm-firefox.xpi`, in the `extension` folder inside MDM's folder.

## Choose what MDM takes

- **Which file types:** **Options → File types → Automatically start downloading the following file types**. Add or remove types, separated by spaces.
- **Sites to leave alone:** **Options → File types → Don't start downloading automatically from the following sites**. Add the site's name, for example `example.com`: it covers `www.example.com` and the site's other subdomains, and the files its pages link to on another server.
- **One browser only:** **Options → General → Capture downloads from the following browsers**. Untick the ones MDM should leave alone.

![Options, File types: the file types MDM takes from the browser, and the sites it leaves alone](images/help/catch-file-types.webp)
*1 the file types MDM takes, 2 the sites it leaves to the browser.*

Everything MDM doesn't take stays with the browser.

## Download a link the browser would open

Links to a PDF or a video file, which the browser would open itself, go to MDM too when their type is listed. To leave one to the browser, hold **Alt** while clicking it: the browser opens it as a plain click would. Any other link: right-click it and choose **Download with MazeDownloadManager**, which takes any type.

## Next steps

- [Browser integration in detail (Firefox, private windows, what is sent) →](browser-integration.md)
- [If the browser doesn't hand downloads over →](troubleshooting.md#the-browser-doesnt-send-downloads-to-mdm)
- [Download overnight →](guide-download-overnight.md)
