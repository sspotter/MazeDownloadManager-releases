# AI assistants (MCP)

[← Back to docs index](README.md)

MDM comes with an [MCP](https://modelcontextprotocol.io) server, `mazedownloadmanager-mcp`, so an AI assistant that supports MCP (Claude Desktop, Claude Code, Cursor, VS Code and others) can work with the downloads in your running MDM. You ask in your own words:

- "What is MDM downloading right now, and how long is left?"
- "Download https://example.com/big.iso to D:\ISOs tonight, don't start it yet."
- "Pause everything that's downloading."
- "Remove the finished downloads from the list but keep the files."

The assistant starts the server itself; you only tell the assistant where it is, once. The server passes each request to the app through its [automation API](command-line.md#the-automation-api), on this computer only.

## What the assistant can do

| Tool | What it does |
|---|---|
| `list_downloads` | Lists your downloads, newest first: file, address, folder, status, size, how much is done, speed. It can list only one id, only one status (Queued, Downloading, Stopped, Complete, Error), only names and addresses that contain some text, or only one category or queue; reports available disk space too. |
| `add_download` | Adds a link and starts it, or only queues it, and says what became of it: added (with its id), in the list already, or waiting for your answer in MDM. It can say the folder, file name, category and queue, the checksum the finished file must have (as the command line's `--checksum`), and a Referer, User-Agent or Cookie header. A magnet link opens **Add torrent** in MDM, for you to choose the files. For a video, the assistant asks you which quality, unless you set one (below). |
| `add_downloads` | Adds up to 100 links at once, kept together in one folder ("Course videos"), and says what became of each. |
| `list_page_files` | Lists the files a web page links to, all or only some types ("all the PDFs on this page"). |
| `list_videos` | Lists a playlist's or channel's videos, for you to say which ones. |
| `retry_download` | Tries a failed download again, or goes on with it from a new address of the same file. |
| `explain_speed` | Says why a download is slow: a limit, its server failing or busy, other downloads, or nothing found. |
| `wait_for_downloads` | Waits until the downloads you mean have ended, and says how they did. |
| `search_downloads` | Finds a download by a question ("PDF from last month"), and by the words inside your files if you turned that on in **Find in my downloads**. |
| `look_in_zip` | Lists the files in a finished ZIP without unpacking it. |
| `download_statistics` | Says how much you downloaded today, in 7 or 30 days, this year or ever, from MDM's own statistics. |
| `send_to_phone` | Sends your connected phone a finished download, a link or a note. It can't send any other file of your computer. |
| `sort_downloads` | Shows what your own sorting rules would move. Nothing moves until you agree; no file is replaced, and **Sorting rules** can undo it. |
| `tune_download` | Changes one download's number of connections or its own speed limit, and says what it had, to put it back. |
| `set_speed_limit` | Limits the speed of each download, or takes the limit off. |
| `pause_downloads` | Pauses running downloads. |
| `resume_downloads` | Starts or resumes stopped, queued or failed downloads. |
| `remove_downloads` | Removes downloads from the list and keeps their files, or deletes the files too when asked. A running download must be paused first. |
| `start_queue` | Starts a download queue (the main queue by default, or by name), now or once at a time you say ("at 2 in the night"; MDM must be open then). |
| `stop_queue` | Stops a download queue (the main queue by default, or by name). |

MDM's list says who added each download: the **Added by** column (right-click the column titles to show it), `status` and the download's event log name the assistant (or **Terminal**). It is the name the program gives, so it tells you which one it was, not what it may do.

## Set it up

**Options → Remote → Command line and agents...** has everything in one window.

### 1. Choose what it may do

| In the window | What the assistant can do |
|---|---|
| Nothing ticked (the default) | Add downloads, and read a page's or a playlist's links. |
| **See the downloads, and pause, start or remove them** | Also list your downloads and act on them, search and sort them, read the statistics and send to your phone. This is MDM's automation API, which `mazedownloadmanager-cli api on` turns on too. |
| **Also delete downloaded files** | Also delete files from the disk. Only this window turns it on. |

These hold for every program that uses MDM's local channel, the command line too: MDM can't tell one from another. An assistant that may also run commands in your terminal can do there whatever you can.

**Video quality** says what a video takes when nobody names a quality: **Ask me each time** (the default: the assistant shows you the qualities and nothing starts until you choose), **Best**, **1080p**, **720p**, **Most compatible** or **Sound only (MP3)**. A video without the height set takes the nearest one below it. A quality you name always wins. When the better qualities need ffmpeg and MDM has none, nothing lower is taken in their place: the assistant and the terminal say so and show what there is.

### 2. Find the server

`mazedownloadmanager-mcp` is next to the app:

| You installed | The server |
|---|---|
| Windows, for you only (the installer's default) | `%LOCALAPPDATA%\Programs\MazeDownloadManager\mazedownloadmanager-mcp.exe` |
| Windows, for everyone | `C:\Program Files\MazeDownloadManager\mazedownloadmanager-mcp.exe` |
| Windows, a zip or [portable copy](portable.md) | `mazedownloadmanager-mcp.exe` in its folder |
| macOS | `/Applications/MazeDownloadManager.app/Contents/MacOS/mazedownloadmanager-mcp` |
| Linux, the .deb or .rpm | `/usr/bin/mazedownloadmanager-mcp` |
| Linux, the .tar.gz | `mazedownloadmanager-mcp` in its folder (the AppImage doesn't expose it: use the .tar.gz) |

A portable copy's server finds the portable copy's MDM by itself, from its own folder.

### 3. Tell your assistant

The window's **Copy for Claude Code** and **Copy for others** copy the texts below with your own path in them. **Copy the skill file** copies a short text that teaches an assistant when and how to use MDM, also without this server, through the [`mdm` command](command-line.md#mdm-in-the-terminal); for Claude Code, save it as `~/.claude/skills/mdm-downloads/SKILL.md`.

**Claude Desktop**: **Settings → Developer → Edit Config** opens `claude_desktop_config.json`. Add the server, then restart Claude Desktop:

```json
{
  "mcpServers": {
    "mdm": {
      "command": "C:\\Users\\you\\AppData\\Local\\Programs\\MazeDownloadManager\\mazedownloadmanager-mcp.exe"
    }
  }
}
```

**Claude Code**:

```
claude mcp add --scope user mdm -- "C:\Users\you\AppData\Local\Programs\MazeDownloadManager\mazedownloadmanager-mcp.exe"
```

**Cursor**: the same `mcpServers` entry as Claude Desktop's, in `~/.cursor/mcp.json` (or add it in Cursor's MCP settings).

**VS Code**: in `.vscode/mcp.json`, or **MCP: Add Server** in the command palette:

```json
{
  "servers": {
    "mdm": {
      "type": "stdio",
      "command": "C:\\Users\\you\\AppData\\Local\\Programs\\MazeDownloadManager\\mazedownloadmanager-mcp.exe"
    }
  }
}
```

Use the path from step 2 (in JSON, every `\` is written `\\`). Other assistants take the same thing: a command to start, no arguments.

## Privacy

MDM itself still sends nothing anywhere: the server talks only to the MDM on this computer, over the token-protected local channel. But what the assistant reads, it passes to its own AI service: when it lists your downloads, their file names, addresses and folders go to that service, under that service's privacy terms. Turn the automation API off, or remove the server from the assistant, when you don't want that.

## When it doesn't work

| The assistant says | What to do |
|---|---|
| MazeDownloadManager isn't running | Start MDM. Adding a download starts it by itself (hidden, in the notification area); listing doesn't. |
| Seeing and controlling downloads is turned off | Tick it in **Options → Remote → Command line and agents...**, if you want that. |
| Videos need yt-dlp | Download any video from MDM's window once, or run `mazedownloadmanager-cli install-ytdlp`. |
| Better qualities need ffmpeg | Run `mazedownloadmanager-cli install-ffmpeg` once, or let MDM's **Download video** window install it. |
| MDM didn't answer in time | A window in MDM may be waiting for you (a question, **Add torrent**); answer it and ask again. |
| MDM refused the request | MDM's channel file is from an earlier start; restart MDM. |
| The tools don't show up at all | Check the path in the assistant's settings, and restart the assistant. Started by hand, `mazedownloadmanager-mcp --help` says what it is. |
