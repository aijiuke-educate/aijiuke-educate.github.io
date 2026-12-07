# aijiuke-educate.github.io

愛揪課 Educate 官方網站：https://aijiuke-educate.github.io/

## 網站裡有什麼

| 網址 | 內容 | 檔案 |
| --- | --- | --- |
| `/` | 首頁 | `index.html` |
| `/mohen/` | 《墨痕傳說》遊戲介紹 | `mohen/index.html` |
| `/mohen/play/` | 《墨痕傳說》訪客版（免登入，進度存在訪客自己的裝置） | `mohen/play/` |
| `/mohen/class/` | 學生入口，自動轉到 Google Apps Script 學生版 | `mohen/class/index.html` |
| `/privacy.html` | 隱私說明 | `privacy.html` |

## 常見的修改

### 換首頁的「本期主打」

打開 `games.json`，把要主打的遊戲設成 `"featured": true`，其他設成 `false`，存檔即可。兩款都設成 `true` 會並排顯示。

### 新增一款遊戲

1. 照 `mohen/` 的結構建一個新資料夾（例如 `newgame/`）：介紹頁、`play/` 訪客版、`class/` 學生入口。
2. 在 `games.json` 加一筆資料，`slug` 填資料夾名稱。

### 學生版的 Apps Script 網址改了

打開 `mohen/class/index.html`，把裡面兩處 `https://script.google.com/...` 換成新網址。
小提醒：在 Apps Script「管理部署作業」裡編輯現有部署、選「新版本」，網址就不會變。

### 更新訪客版的題目

訪客版用的是 `mohen/play/index.html` 裡內建的題庫，不會跟著試算表自動更新。
在試算表改完題目後，把新版 Index.html 換上去即可。
