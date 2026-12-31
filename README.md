# 金幣節拍器（公測版）

像素風節拍器的公開測試版，只提供基本功能：調速度、跟著點 4 下、常用拍號、音色、音量，以及角色、場景、天氣和小彩蛋。可以加入手機主畫面，沒有網路也能用。

進階功能（跟著歌曲、分析音檔、時間軸）在 [coin-metronome](https://github.com/sayuyu926/coin-metronome) 繼續開發，不會出現在這裡。

## 檔案

- `index.html`、`app.js`、`beta.css`：頁面、節拍器和版面
- `install.js`、`manifest.webmanifest`、`sw.js`、`icons/`：加入主畫面、離線使用、更新
- `feedback.js`、`tools/feedback-backend.gs`：回饋表，和放在作者 Google 帳號裡的收件程式
- `guide/`：公開的使用手冊，`guide/` 是一般民眾版，`guide/music/` 是音樂親友版
- `config.js`：版本號碼，和回饋收件網址
- `dict-beta.js`：公測版自己的文字（繁中、英、日、德）
- `shared/`：從開發版複製過來的場景、角色、彩蛋、收藏冊、翻譯和配色，**不要直接修改**；來源版本寫在 `shared/SOURCE.txt`

## 更新網站

```
node tools/sync.cjs <coin-metronome 資料夾> <commit>   # 需要新的共用檔案時
node tools/build.cjs                                   # 每次修改後都要執行，更新 sw.js 的檔案清單
```

已經打開過的人，下次打開時，如果還沒碰過畫面，會自動換成新版；正在播放、開著視窗或已經操作過，就等節拍停下後在最上方顯示「有新版本可以用」，按下才更換。

## 直接打開某個視窗

- 網址後面加 `#install`：加入主畫面的步驟
- 網址後面加 `#feedback`：回饋表

## 資料

- 設定、金幣和收藏冊只存在使用者的裝置
- 回饋表不收姓名和聯絡方式。裝置種類、瀏覽器、畫面大小會先顯示給填寫的人看，可以關掉不附
- 開啟「天氣跟著真實世界」時會向 [Open-Meteo](https://open-meteo.com/) 查詢天氣；用自己的位置時，先取到約 10 公里的精度

## 測試

```
node --test tests/i18n.test.cjs tests/backend.test.cjs
node tools/build.cjs --check
node tests/browser.cjs [basic|layout|offline|install|feedback]
```

瀏覽器測試用 Chromium 和模擬的收件程式。iPhone 和 Android 實機、Safari、Firefox，以及真正的 Google 收件程式，要另外確認。

## 來源與授權

- 六位角色由網站作者提供，未經同意請勿另作他用
- 場景底圖和寵物以 Canva 的 AI 圖片功能產生
- 俐方體 11 號（`shared/cubic11-OFL.txt`）和 Bravura 音樂字型（`shared/assets/bravura-OFL.txt`）採 SIL OFL 授權
- 天氣資料來自 Open-Meteo（CC BY 4.0）
