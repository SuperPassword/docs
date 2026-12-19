---
title: "讀取、注入與執行"
---

在測試保險庫 Demo 建立 Database 項目。參照格式為 `sp://保險庫/項目/[區段/]欄位`。空格請寫成 `%20`。

## sp read

輸出到新的私有檔案，避免寫入 CI 紀錄。用完請刪除明文檔案。

```sh
sp read 'sp://Demo/Database/password' -o ./db-password
sp read 'sp://Demo/Database/Connection/API%20key' -o ./api-key
```

## sp inject

將範本存為 `app.tpl`。嚴格模式會拒絕部分影響結構的字元。請依目標格式驗證輸出。

```text
DB_PASSWORD={{ sp://Demo/Database/password }}
```

```sh
sp inject --strict -i app.tpl -o app.env
```

## sp run

直接將值傳給子程序。把 `./deploy` 換成你的執行檔。不要印出環境變數，轉換後的值可能無法遮蔽。

```sh
sp run --env 'DB_PASSWORD=sp://Demo/Database/password' -- ./deploy
```
