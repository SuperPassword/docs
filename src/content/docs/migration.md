---
title: "Migrate from op"
---

Inventory references, permissions, files and expected exit codes. Start with synthetic fixtures in a separate vault. Create new Super Password identities. Never give `sp` your 1Password token.

## Map fields and files

Recreate items using the Web app or a protected JSON template. Check the 20 templates. Up to 100 custom fields and 10 attachments per item, 1 MiB per file. Use a unique field ID or a section when labels repeat or match built-ins like `password`.

```sh
sp item template list
sp read -n 'op://Demo/Database/Connection/API%20key' -o ./new-key
sp item attachment list Files --vault Demo
sp item attachment get Files config.bin --vault Demo -o ./new.bin
cmp ./expected.bin ./new.bin
```

## Switch one job first

Both URI schemes work. Enable `SP_OP_COMPAT=1` only for supported `OP_*` aliases in a clean environment. Compare field values privately, JSON keys, newlines and exit codes. Keep the old job available until the new one passes, then revoke unused credentials.
