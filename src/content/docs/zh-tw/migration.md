---
title: "從 op 遷移"
---

盤點參照、權限、檔案與預期結束碼。先在獨立保險庫使用模擬資料，再建立 Super Password 身分。切勿將 1Password 權杖交給 `sp`。

## 對應欄位與檔案

透過網頁或受保護的 JSON 範本重建項目。檢查 20 種範本。每項上限 100 個自訂欄位及 10 個附件，每檔 1 MiB。若標籤重複或與 `password` 等內建欄位同名，請指定唯一 ID 或區段。

```sh
sp item template list
sp read -n 'op://Demo/Database/Connection/API%20key' -o ./new-key
sp item attachment list Files --vault Demo
sp item attachment get Files config.bin --vault Demo -o ./new.bin
cmp ./expected.bin ./new.bin
```

## 先切換一個工作

兩種 URI 前綴都可用。只在乾淨環境以 `SP_OP_COMPAT=1` 啟用支援的 `OP_*` 別名。私下比對欄位值、JSON 鍵、換行和結束碼。新工作驗證通過前保留舊工作，完成後撤銷閒置憑證。
