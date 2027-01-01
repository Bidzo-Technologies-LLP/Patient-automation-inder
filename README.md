# Patient-automation-inder

## Office Ally login

The scripts read the Office Ally login from environment variables, so it never goes in the code.

1. Copy `.env.example` to `.env`.
2. Fill in `OFFICE_ALLY_USERNAME` and `OFFICE_ALLY_PASSWORD`. Put the password in double quotes if it contains `#` or spaces.
3. Run a script with the file loaded (Node.js 20.6 or later):

```bash
node --env-file=.env tests/recorded.js
```

Git ignores `.env`. Never commit it.
