# Scene Explainer: understand any movie or TV scene, with Google Gemini

A browser extension for Opera GX, Chrome and Edge. Open it on the film or the series you are watching to read what is going on in that scene, without spoilers, and ask your own questions. It works through your Google Gemini account, so there is no API key to create and no token to pay for.

## Screen

At [0:13 in this YouTube clip from *The Last of the Mohicans*](https://www.youtube.com/watch?v=Ii2fRyUBa5s&t=13s), a column of British soldiers crosses a clearing. Click the filmstrip icon on the right and keep the Gemini window open until the explanation appears.

[![Open Scene Explainer, read the explanation and ask which war the film depicts](docs/screen/walkthrough.gif)](docs/screen/walkthrough.gif)

Select the suggested question or choose **Ask something..**, type *Which war is this?* and press **Enter**. The answer appears in the same panel.

| Open the widget | Read the explanation | Ask a follow-up |
| :---: | :---: | :---: |
| [![Filmstrip icon on the right edge of the YouTube page at 0:13](docs/screen/open.webp)](docs/screen/open.webp) | [![Scene Explainer describes the military column and suggests a question](docs/screen/explanation.webp)](docs/screen/explanation.webp) | [![Gemini answers “Which war is this?” in the same panel](docs/screen/follow-up.webp)](docs/screen/follow-up.webp) |

Click a screenshot to see it at full resolution. The GIF shows the real panel with wait times shortened.

Gemini uses the video title and playback time, not the video frames. Its explanation may cover more than the exact moment on screen.

<details>
<summary>Italian interface</summary>

<img width="303" height="264" alt="Scene Explainer in Italian while a follow-up is loading" src="https://github.com/user-attachments/assets/85834a94-6740-406a-aa6e-7d7f78c6ca42" />

</details>

## Features

- **Explains the scene at the minute you are watching,** and stops there: what happens later is not told.
- **Suggests a question** about how the story got to that point. One click asks it.
- **Answers yours.** *Ask something..* opens a field for any question about the scene.
- **Speaks five languages:** English, Italian, Spanish, French and German.
- **Stays out of the way.** A small icon on the edge of the page, on the left or on the right, at the height you like. The panel closes by itself after a few seconds, unless you stop the countdown.
- **Shows your limits.** How much of the current and weekly allowance of Gemini you have used, and when it is renewed.

## Install

1. Download the ZIP from the [latest release](https://github.com/tiadiff/Ai-SceneExplainer/releases/latest) and extract it to a folder that you will keep, or clone the repository. The browser reads the extension from that folder.
2. Open `opera://extensions`, `chrome://extensions` or `edge://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and choose the folder that contains `manifest.json`.
5. Sign in to [gemini.google.com](https://gemini.google.com) in the same browser.

Then open a page with a video, such as YouTube, and click the filmstrip icon on its edge. The language is in the settings of the panel.

## Good to know

- **A small Gemini window opens while the answer is written.** Leave it open until the text appears.
- The questions count towards the limits of your Gemini account. The extension chooses the Flash model, which is the lightest.
- It depends on the Gemini website. If Google changes the page, the extension may stop working until it is updated.
- Gemini recognizes the film from the title of the page. A clear title gives a better answer, and an answer can still be wrong.

## Privacy

The title of the video, the playback time and your questions go to Gemini, through your account. There is no other server. Settings and statistics stay in the browser.

## Code structure

| File | What it does |
| :--- | :--- |
| `content.js`, `content.css` | Find the video, draw the icon and the panel, prepare the question in your language |
| `background.js` | Opens the Gemini window and carries the messages between the two pages |
| `gemini_scraper.js` | Chooses the model, sends the question, reads the answer and the limits |
| `popup.html`, `popup.js`, `popup.css` | Statistics of the extension icon |
| `manifest.json` | Manifest V3 configuration |

## Contributing

Bug reports and ideas are welcome in the [issues](https://github.com/tiadiff/Ai-SceneExplainer/issues). Tell which site and which browser you were using.

## Related extensions

- [VoxFlow](https://github.com/tiadiff/Text-To-Speech-Opera-GX-Extension) reads the selected text aloud.
- [YouTube MP3 and MP4 downloader](https://github.com/tiadiff/YouTube-mp3-4-Downloader) adds two download buttons to YouTube.

## License

[MIT](LICENSE). This project is not affiliated with Google or Opera.
