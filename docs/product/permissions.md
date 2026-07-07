# Permissions

Auth and RBAC for the admin area. **Hard gates**: any work touching this doc
is high-risk lane per `docs/FEATURE_INTAKE.md`.

## Authentication

- Supabase Auth, email/password, for exactly two staff accounts.
- Visiting any `/admin/...` route unauthenticated redirects to the login page.
- After login the system resolves the user's role from `admin_users`.

## Data Model — `admin_users`

| Field | Type | Notes |
| --- | --- | --- |
| id | uuid | PK, linked to the Supabase Auth user id |
| full_name | text | |
| role | enum | `SUPER_ADMIN` \| `ADMIN` |
| created_at | timestamp | |

## RBAC Matrix

Enforced with **Row Level Security at the Postgres layer** — frontend checks
are UX only, never the security boundary.

| Resource | SUPER_ADMIN | ADMIN |
| --- | --- | --- |
| Product types | Full CRUD | View + edit only (no create/delete) |
| Products | Full CRUD incl. permanent delete | Create/edit/soft-delete; **no permanent delete** |
| Blog posts | Full CRUD | Full CRUD |
| Partners | Full CRUD | Full CRUD |
| About content | Full CRUD | Edit only |
| Admin accounts | Full CRUD | No access (menu item hidden, RLS denies) |

## Rules

- ADMIN "delete" on products sets `deleted_at` (soft delete). Only
  SUPER_ADMIN sees and can use "Xóa vĩnh viễn".
- The admin-accounts menu section is visible only to SUPER_ADMIN.
- `created_by` / `updated_by` on products and posts serve as the audit trail.
- R2 bucket: public read for images only; write requires an authenticated
  admin path (no public write credentials in the client).
