---
title: "Read, inject and run"
---

Use a test vault named Demo with a Database item. References follow `sp://vault/item/[section/]field`. Encode spaces as `%20`.

## sp read

Write to a new private file instead of printing to a build log. Remove plaintext files when finished.

```sh
sp read 'sp://Demo/Database/password' -o ./db-password
sp read 'sp://Demo/Database/Connection/API%20key' -o ./api-key
```

## sp inject

Save the template as `app.tpl`. Strict mode rejects some structural characters. Validate the output in the target format.

```text
DB_PASSWORD={{ sp://Demo/Database/password }}
```

```sh
sp inject --strict -i app.tpl -o app.env
```

## sp run

Pass a value directly to a child process. Replace `./deploy` with your executable. Avoid printing environment variables. Masking can miss transformed values.

```sh
sp run --env 'DB_PASSWORD=sp://Demo/Database/password' -- ./deploy
```
