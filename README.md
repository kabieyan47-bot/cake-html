# 巷弄菓子室 Alley Patisserie — 網站部署與修改指南

## 檔案結構
- `index.html`：首頁
- `products.html`：蛋糕款式與價目表（含分類篩選）
- `about.html`：關於我們與門市資料
- `css/style.css`：全站共用樣式
- `js/main.js`：手機選單、分類篩選及 GTM `whatsapp_click` 事件
- `images/`：蛋糕及餅房圖片
- `sitemap.xml`、`robots.txt`：搜尋引擎 SEO 設定
- `vercel.json`：Vercel 靜態託管設定

## 上線前 3 項必改項目
1. **替換 WhatsApp 電話號碼**：全站搜尋 `8526542xxxx` 及 `6542-xxxx` / `6542 xxxx`，改為你的實際電話號碼。
2. **填入 GTM 容器編號**：於 `index.html`、`products.html`、`about.html` 搜尋 `GTM-XXXXXXX`，替換為你的 Google Tag Manager ID。
3. **更換為你的自訂網址**：於 `index.html`、`products.html`、`about.html`、`sitemap.xml` 及 `robots.txt` 搜尋 `https://alleypatisserie.hk`，全部替換為你的 Vercel 自訂網域（例如 `https://yourcake.hk`）。

## GTM 接駁 GA4 設定（`whatsapp_click`）
`js/main.js` 會在用戶點擊任何 `wa.me` 連結時推送以下資料到 `window.dataLayer`：
- 事件名稱（Custom Event）：`whatsapp_click`
- 建議於 GTM 建立 Data Layer Variables：
  - `button_location`（例如 `hero_cta`、`product_card`、`floating_button`、`footer_link`）
  - `product_name`（蛋糕名稱或 `general_inquiry`）
- 於 GTM 新增 **GA4 Event Tag**，Event Name 設為 `whatsapp_click`，觸發條件（Trigger）設為 Custom Event = `whatsapp_click`。

## 部署到 Vercel
1. 將整個資料夾上傳到 GitHub repository，或直接於本機執行 `npx vercel --prod`。
2. 在 Vercel Project Settings → **Domains** 綁定你的自訂網址即可。
