---
title: "Upgrade and roll back"
---

An unchanged database schema does not guarantee compatibility. The server can rewrite the payload in Store format 3 or 4. An older server may no longer read it.

## Before updating

Pause writes and record the current images and settings. Take a full PostgreSQL backup or a consistent SQLite backup with the app stopped. Restore it in isolation and verify a test read before proceeding.

## Validate the upgrade

Update the server, web client and CLI together. Sessions, directory changes, Connect and writable or multi-vault service accounts can trigger Store 4. Check browser login, signup restrictions and a service account before resuming writes.

```sh
sp status
sp whoami
sp read 'sp://Demo/Database/username' -o ./upgrade-check
```

## Roll back

Stop writes again and preserve the new database separately. Restore the previous images, clients, settings and matching snapshot as a unit. Later writes will be absent. Reapply revocations and verify permissions before restoring traffic.
