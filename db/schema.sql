-- =============================================================
--  English for Python — Relational schema for Supabase
--  Stage 1: tables, relationships, Row-Level Security, triggers
--  Run this once in:  Supabase Dashboard → SQL Editor → New query → Run
-- =============================================================

-- ---------- Extensions ----------
create extension if not exists pgcrypto;   -- for gen_random_uuid()

-- =============================================================
--  TABLES
-- =============================================================

-- 1:1 with auth.users — a row is auto-created on sign-up (see trigger below)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        text not null default 'student' check (role in ('student','teacher')),
  name        text not null default '',
  email       text,
  motto       text,
  hobbies     text,
  about       text,
  xp          int  not null default 0,
  streak      int  not null default 0,
  last_active date,
  created_at  timestamptz default now()
);

create table if not exists public.classes (
  id          uuid primary key default gen_random_uuid(),
  teacher_id  uuid not null references public.profiles(id) on delete cascade,
  title       text not null,
  grade       text,
  invite_code text unique not null,
  created_at  timestamptz default now()
);

-- which students belong to which classes
create table if not exists public.class_members (
  class_id   uuid references public.classes(id) on delete cascade,
  student_id uuid references public.profiles(id) on delete cascade,
  joined_at  timestamptz default now(),
  primary key (class_id, student_id)
);

create table if not exists public.assignments (
  id              uuid primary key default gen_random_uuid(),
  teacher_id      uuid not null references public.profiles(id) on delete cascade,
  module_id       text not null,
  unit_ids        text[] not null default '{}',
  task_types      text[] not null default '{}',
  target_type     text not null default 'all-classes'
                  check (target_type in ('all-classes','class','students')),
  target_class_id uuid references public.classes(id) on delete cascade,
  deadline        date,
  instructions    text,
  created_at      timestamptz default now()
);

-- assignment → specific students (when target_type = 'students')
create table if not exists public.assignment_students (
  assignment_id uuid references public.assignments(id) on delete cascade,
  student_id    uuid references public.profiles(id) on delete cascade,
  primary key (assignment_id, student_id)
);

-- one row per task attempt
create table if not exists public.progress (
  id           uuid primary key default gen_random_uuid(),
  student_id   uuid not null references public.profiles(id) on delete cascade,
  module_id    text,
  lesson_id    text,
  task_id      text,
  score        int,
  is_correct   boolean,
  hints_used   int default 0,
  time_spent   int default 0,
  xp_awarded   int default 0,
  completed_at timestamptz default now()
);
create index if not exists progress_student_idx on public.progress(student_id);

create table if not exists public.vocabulary (
  id               uuid primary key default gen_random_uuid(),
  student_id       uuid not null references public.profiles(id) on delete cascade,
  word             text not null,
  definition_en    text,
  translation_ru   text,
  example          text,
  source           text,
  module_id        text,
  module_name      text,
  mastery_level    int default 0,
  review_count     int default 0,
  is_favorite      boolean default false,
  next_review_date date,
  added_at         timestamptz default now()
);
create index if not exists vocabulary_student_idx on public.vocabulary(student_id);

create table if not exists public.recommendations (
  id           uuid primary key default gen_random_uuid(),
  teacher_id   uuid references public.profiles(id) on delete cascade,
  student_id   uuid not null references public.profiles(id) on delete cascade,
  lesson_id    text,
  lesson_title text,
  target_type  text default 'general',
  text         text,
  status       text default 'sent',
  created_at   timestamptz default now()
);

-- =============================================================
--  HELPER FUNCTIONS  (SECURITY DEFINER — run with owner rights)
-- =============================================================

-- All cross-table checks used inside RLS policies go through SECURITY DEFINER
-- functions. These run with the function owner's rights and therefore DO NOT
-- re-trigger row-level security on the tables they read — which is exactly what
-- prevents the "infinite recursion in policy" error (Postgres 42P17) when two
-- tables reference each other (classes ⇄ class_members, assignments ⇄ …).

-- Is the current user a teacher of the given student?
create or replace function public.is_teacher_of(student uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1
    from public.class_members cm
    join public.classes c on c.id = cm.class_id
    where cm.student_id = student
      and c.teacher_id = auth.uid()
  );
$$;

-- Does the current user own (teach) this class?
create or replace function public.is_class_owner(cid uuid)
returns boolean language sql security definer stable as $$
  select exists (select 1 from public.classes where id = cid and teacher_id = auth.uid());
$$;

-- Is the current user a member (student) of this class?
create or replace function public.is_class_member(cid uuid)
returns boolean language sql security definer stable as $$
  select exists (select 1 from public.class_members where class_id = cid and student_id = auth.uid());
$$;

-- Is the current user a student in any class taught by this teacher?
create or replace function public.is_student_of_teacher(teacher uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.class_members cm
    join public.classes c on c.id = cm.class_id
    where cm.student_id = auth.uid() and c.teacher_id = teacher
  );
$$;

-- Does the current user own this assignment?
create or replace function public.is_assignment_owner(aid uuid)
returns boolean language sql security definer stable as $$
  select exists (select 1 from public.assignments where id = aid and teacher_id = auth.uid());
$$;

-- Is this assignment explicitly addressed to the current user?
create or replace function public.is_assignment_for_me(aid uuid)
returns boolean language sql security definer stable as $$
  select exists (select 1 from public.assignment_students where assignment_id = aid and student_id = auth.uid());
$$;

-- Auto-create a profile when a user signs up.
-- name/role come from the sign-up metadata (options.data on the client).
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, role, name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'role', 'student'),
    coalesce(new.raw_user_meta_data->>'name', ''),
    new.email
  )
  on conflict (id) do nothing;
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Student joins a class by invite code (bypasses RLS safely)
create or replace function public.join_class_by_code(p_code text)
returns public.classes language plpgsql security definer as $$
declare c public.classes;
begin
  select * into c from public.classes where invite_code = upper(trim(p_code));
  if c.id is null then raise exception 'Class not found'; end if;
  insert into public.class_members (class_id, student_id)
    values (c.id, auth.uid())
    on conflict do nothing;
  return c;
end; $$;

-- Teacher adds a student to their class by email
create or replace function public.add_student_by_email(p_class uuid, p_email text)
returns public.profiles language plpgsql security definer as $$
declare s public.profiles;
begin
  if not exists (select 1 from public.classes where id = p_class and teacher_id = auth.uid()) then
    raise exception 'Not your class';
  end if;
  select * into s from public.profiles
    where lower(email) = lower(trim(p_email)) and role = 'student';
  if s.id is null then raise exception 'No student account with that email'; end if;
  insert into public.class_members (class_id, student_id)
    values (p_class, s.id) on conflict do nothing;
  return s;
end; $$;

-- =============================================================
--  ROW-LEVEL SECURITY
-- =============================================================
alter table public.profiles            enable row level security;
alter table public.classes             enable row level security;
alter table public.class_members       enable row level security;
alter table public.assignments         enable row level security;
alter table public.assignment_students enable row level security;
alter table public.progress            enable row level security;
alter table public.vocabulary          enable row level security;
alter table public.recommendations     enable row level security;

-- profiles: self read/write; teachers read their students
drop policy if exists "profiles self read"    on public.profiles;
drop policy if exists "profiles teacher read" on public.profiles;
drop policy if exists "profiles self insert"  on public.profiles;
drop policy if exists "profiles self update"  on public.profiles;
create policy "profiles self read"    on public.profiles for select using (id = auth.uid());
create policy "profiles teacher read" on public.profiles for select using (public.is_teacher_of(id));
create policy "profiles self insert"  on public.profiles for insert with check (id = auth.uid());
create policy "profiles self update"  on public.profiles for update using (id = auth.uid());

-- classes: teacher owns; members can read
drop policy if exists "classes teacher all" on public.classes;
drop policy if exists "classes member read" on public.classes;
create policy "classes teacher all" on public.classes for all
  using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy "classes member read" on public.classes for select
  using (public.is_class_member(id));

-- class_members: teacher manages; student sees/joins/leaves own rows
drop policy if exists "members teacher manage" on public.class_members;
drop policy if exists "members self read"  on public.class_members;
drop policy if exists "members self join"  on public.class_members;
drop policy if exists "members self leave" on public.class_members;
create policy "members teacher manage" on public.class_members for all
  using     (public.is_class_owner(class_id))
  with check(public.is_class_owner(class_id));
create policy "members self read"  on public.class_members for select using (student_id = auth.uid());
create policy "members self join"  on public.class_members for insert with check (student_id = auth.uid());
create policy "members self leave" on public.class_members for delete using (student_id = auth.uid());

-- assignments: teacher owns; students read those addressed to them
drop policy if exists "assignments teacher all"   on public.assignments;
drop policy if exists "assignments student read"  on public.assignments;
create policy "assignments teacher all" on public.assignments for all
  using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy "assignments student read" on public.assignments for select using (
     (target_type = 'all-classes' and public.is_student_of_teacher(teacher_id))
  or (target_type = 'class'       and public.is_class_member(target_class_id))
  or (target_type = 'students'    and public.is_assignment_for_me(id))
);

-- assignment_students
drop policy if exists "asg_students teacher"   on public.assignment_students;
drop policy if exists "asg_students self read" on public.assignment_students;
create policy "asg_students teacher" on public.assignment_students for all
  using     (public.is_assignment_owner(assignment_id))
  with check(public.is_assignment_owner(assignment_id));
create policy "asg_students self read" on public.assignment_students for select using (student_id = auth.uid());

-- progress: student owns; teacher reads
drop policy if exists "progress self all"     on public.progress;
drop policy if exists "progress teacher read" on public.progress;
create policy "progress self all"     on public.progress for all
  using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "progress teacher read" on public.progress for select using (public.is_teacher_of(student_id));

-- vocabulary: student owns; teacher reads
drop policy if exists "vocab self all"     on public.vocabulary;
drop policy if exists "vocab teacher read" on public.vocabulary;
create policy "vocab self all"     on public.vocabulary for all
  using (student_id = auth.uid()) with check (student_id = auth.uid());
create policy "vocab teacher read" on public.vocabulary for select using (public.is_teacher_of(student_id));

-- recommendations: teacher owns; student reads own
drop policy if exists "rec teacher all"  on public.recommendations;
drop policy if exists "rec student read" on public.recommendations;
create policy "rec teacher all"  on public.recommendations for all
  using (teacher_id = auth.uid()) with check (teacher_id = auth.uid());
create policy "rec student read" on public.recommendations for select using (student_id = auth.uid());

-- =============================================================
--  Done. Tables, security and triggers are ready.
-- =============================================================
