# Relational database — setup (Stage 1)

This sets up the proper relational database with secure authentication.
You only do this **once**, in your existing Supabase project.

## Step 1 — Run the schema

1. Open your project at **https://supabase.com/dashboard**
2. Left menu → **SQL Editor** → **New query**
3. Open the file `db/schema.sql` (in this project), copy **all** of it, paste into the editor
4. Press **Run** (bottom right)

You should see “Success. No rows returned”. This creates 8 tables, the security
rules (RLS) and the trigger that auto-creates a profile when someone signs up.

To check: left menu → **Table Editor** — you should now see
`profiles`, `classes`, `class_members`, `assignments`, `assignment_students`,
`progress`, `vocabulary`, `recommendations`.

## Step 2 — Turn OFF “Confirm email”  ⚠️ REQUIRED

Sign-up will fail with “the project still requires email confirmation” until you do this.

1. Left menu → **Authentication**
2. Open **Sign In / Providers** (in some versions: **Providers**)
3. Click the **Email** provider to expand it
4. Find **“Confirm email”** and switch it **OFF**
5. Click **Save**

> Can’t find it? It may instead be under **Authentication → Settings →
> “Enable email confirmations”** — turn that **off**. Either toggle does the same thing.

Without this, students/teachers create an account but Supabase won’t log them in until
they click a confirmation link in their email — which breaks a classroom tool.

## Step 3 — Tell me it’s done

Once the schema has run and Email auth is on, say **“схема готова”** and I’ll start
**Stage 2**: switching the app’s registration/login to this database, then moving
classes, assignments, progress and vocabulary onto the new tables, and finally
migrating your existing users.

---

### What the tables are for

| Table | Holds |
|-------|-------|
| `profiles` | one row per user — name, role, XP, streak, motto, hobbies |
| `classes` | classes created by teachers (with invite code) |
| `class_members` | which student is in which class |
| `assignments` | tasks a teacher assigns (module, units, types, deadline) |
| `assignment_students` | when an assignment targets specific students |
| `progress` | every task attempt (score, correct, XP) |
| `vocabulary` | each student’s saved words and mastery |
| `recommendations` | teacher feedback to students |

### Why this is better than the single `kv_store` table
- **Real queries** — e.g. “all students in class 9A with accuracy &lt; 50%”.
- **Data integrity** — foreign keys stop orphaned/broken records.
- **Security (RLS)** — students see only their own data; a teacher sees only
  *their* students; nobody can read other people’s data even with the public key.
- **No lost edits** — each record is its own row, so two people editing at once
  no longer overwrite each other.

> The current `kv_store` table keeps working until the migration is finished, so
> nothing breaks while we build the new layer.
