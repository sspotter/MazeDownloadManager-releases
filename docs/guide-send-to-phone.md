# How do I send a download to my phone, or control MDM from it?

[← Back to docs index](README.md)

Click **Phone** in MDM's toolbar and follow its three steps. With MDM's Android app, one code does both: the phone sees and controls the PC's downloads, and on the PC you right-click a download → **Send to** and the phone's name. An iPhone, or a phone without the app, controls MDM from its browser. Nothing listens until you allow phones, and only on your local network.

## Connect MDM's Android app

1. On the PC, click **Phone** in the toolbar. **Get the app** shows a QR code of the Download page: scan it, install the app, then click **It's installed**.
2. Tick **Allow phones on this network** and click **Next**. If Windows asks about networks, allow private networks.
3. On the phone, on the same Wi-Fi, open MDM → **Settings** → **My PC**, tap the PC's name and type the code the PC shows.

The window then lists **Your phones**; **Remove** disconnects one.

## Control MDM from your phone's browser

1. On the computer: **Options → Remote**, tick **Let phones and computers on the local network control MDM**, and click **OK**. The page shows the address to open.
2. Click **Pair a device...**: it shows a QR code, the address and a code.
3. On the phone, on the same Wi-Fi, scan the QR code with the camera.
4. The browser warns that the certificate isn't trusted. That is expected: MDM made its own certificate on your computer. The certificate's SHA-256 fingerprint in the warning's details is the one **Options → Remote** shows. Continue to the page.
5. Give the phone a name and tap **Pair**.

![Options, Remote, with the remote control switch, Pair a device and Send to devices ringed](images/help/howto-remote.webp)
*Turn the remote control on, then Pair a device...; Send to devices... lists where downloads can go.*

The page on the phone lists your downloads with their progress, and adds, pauses, starts and removes them. Nothing is installed on the phone, and no outside service is involved. The first time, Windows may ask whether MDM may communicate on networks: allow it on private networks, or the phone can't reach MDM.

## Send a download to a phone or another computer

The other device needs MDM too, such as MDM on Android or on another computer, on the same network.

1. On the other device, turn its remote control on and choose **Pair a device...**: it shows a code.
2. Here: **Options → Remote → Send to devices...**. The MDMs on this network are listed: click one, or type its address. Type its code and click **Pair**.
3. From then on, right-click a download → **Send to** and the device's name. **Download File Info** has a **Send to** button too.

A download that isn't finished goes as its address and starts there at once. A finished one goes as its file, checked at the end. A torrent goes as its magnet link.

## Next steps

- [Control MDM from your phone, in detail →](remote-control.md)
- [MDM on Android →](android.md)
- [All how-to guides →](how-to.md)
