# Gulabi Chori API

Use Node.js 22.13+ and MySQL. From Backend, run `npm ci` on a fresh checkout.
Copy `.env.example` to `.env` if missing. Set DB_USER and DB_PASSWORD for an
application account with access to DB_NAME. Set DB_SOCKET for a Unix socket
connection or use DB_HOST and DB_PORT for TCP.

If the database does not exist, an administrator can create it with
`CREATE DATABASE gulabi_chori CHARACTER SET utf8mb4;` and grant the application
account access. Startup does not create databases or tables.

Run `npm run dev` for automatic reloads, `npm start` for normal startup
and `npm test` for HTTP tests with mocked database queries.

- GET http://localhost:5000/api/health checks the API process.
- GET http://localhost:5000/api/health/db runs SELECT 1 and returns HTTP 503
  when MySQL is unavailable.

The React apps provide the views. Express routes dispatch requests to
controllers that return JSON. Models use the shared Knex instance in src/config/database.js with the mysql2 driver.
Set CORS_ORIGINS to a comma-separated list of allowed browser origins.

## MySQL migrations

The API and Knex CLI share `knexfile.mjs` and the same DB_* settings.
From Backend, run `npm run migrate` before creating an admin. The migration
account needs schema privileges and read/write access to Knex metadata.
The initial migration creates admins or checks for the required columns
on an existing table and keeps its rows.

The next migration adds users, categories, products, galleries, testimonials
and admin_audit_logs. Dashboard accounts remain in admins. Store only password
hashes in users.password. Status defaults to 1 (active). Each product requires
a category and a unique product_code. Remove or reassign products before
deleting their category. Rolling back this migration drops all six tables
and their data, including audit records.

- `npm run migrate:status` lists completed and pending migrations.
- `npm run migrate:make -- create_products` generates an ES module in migrations/.
- `npm run migrate:rollback` reverts the latest reversible batch. Automatic
  rollback of the initial admins migration is blocked to protect existing accounts.

## Dashboard authentication

Set JWT_SECRET in .env to a private random value generated with
`openssl rand -hex 48`. Keep it stable across restarts. Configure the database
first. The admin creation command needs INSERT on admins. Normal login
requires SELECT and UPDATE on admins.

To create the first admin, run these commands in Bash from Backend.
Replace the sample address. Passwords must be at least 12 characters and at
most 72 UTF-8 bytes.

```bash
read -rs -p "Admin password " ADMIN_PASSWORD
echo
ADMIN_PASSWORD="$ADMIN_PASSWORD" npm run create-admin -- admin@example.com
unset ADMIN_PASSWORD
```

Run `npm run dev` in Backend and Dashboard in separate terminals.
Use localhost for both apps. The dashboard defaults to
http://localhost:5000/api. Override VITE_API_URL in Dashboard for other
deployments. In production use HTTPS, NODE_ENV=production, same-site
hosting and set CORS_ORIGINS to the trusted dashboard origin.

POST /api/auth/login accepts JSON with email, password and optional boolean
remember. The HttpOnly cookie expires with the browser session or after one
hour, whichever comes first. Remember Me persists it for seven days. A new
login replaces the admin's previous session. GET /api/auth/me returns the
active admin's id and email. POST /api/auth/logout clears the cookie and
revokes the session. Include credentials with browser requests. Apply
requireAdmin from src/middleware/auth.js to each private API route.
