create table if not exists projects (
  id          integer generated always as identity primary key,
  name        text not null,
  tagline     text not null default '',
  summary     text not null,
  interface   text[] not null default '{}',
  server      text[] not null default '{}',
  data        text[] not null default '{}',
  repo_url    text,
  live_url    text,
  image_url   text,
  featured    boolean not null default true,
  position    integer not null default 0
);

-- Short updates on the home page: something built, or a request to visitors.
create table if not exists posts (
  id          integer generated always as identity primary key,
  kind        text not null check (kind in ('build', 'request')),
  title       text not null,
  topic       text not null default '',
  body        text not null,
  url         text,
  created_at  timestamptz not null default now()
);
create index if not exists posts_created_at_idx on posts (created_at desc);

create table if not exists messages (
  id          integer generated always as identity primary key,
  name        text not null,
  email       text not null,
  body        text not null,
  read_at     timestamptz,
  created_at  timestamptz not null default now()
);
create index if not exists messages_created_at_idx on messages (created_at desc);

-- One row per action and visitor (stored as a keyed hash, never a raw IP).
create table if not exists rate_limits (
  key         text primary key,
  hits        integer not null,
  resets_at   timestamptz not null
);

-- Page views and link clicks. `visitor` is a keyed hash, never an IP. It changes every
-- day, so it cannot follow anyone, unless the visitor accepted the cookie.
create table if not exists visits (
  id          integer generated always as identity primary key,
  visitor     text not null,
  event       text not null check (event in ('view', 'click')),
  label       text not null default '',
  source      text not null default '',
  country     text not null default '',
  device      text not null default '',
  created_at  timestamptz not null default now()
);
-- True when the visitor accepted the cookie. Their hash then stays the same between days.
alter table visits add column if not exists known boolean not null default false;
create index if not exists visits_visitor_idx on visits (visitor);
create index if not exists visits_created_at_idx on visits (created_at desc);

-- The CV uploaded from the dashboard. There is only ever one row.
create table if not exists cv (
  id          integer primary key default 1 check (id = 1),
  name        text not null,
  data        bytea not null,
  updated_at  timestamptz not null default now()
);

-- Certificates on the home page. An uploaded file is shown instead of the link.
create table if not exists certificates (
  id          integer generated always as identity primary key,
  title       text not null,
  issuer      text not null,
  year        integer not null,
  month       integer check (month between 1 and 12),
  url         text,
  file        bytea,
  file_type   text
);
-- Stored uncompressed, so a piece can be read without loading the whole file.
alter table certificates alter column file set storage external;
alter table cv alter column data set storage external;

-- Pieces of a file that is still being uploaded.
create table if not exists upload_parts (
  upload      uuid not null,
  part        integer not null,
  data        bytea not null,
  created_at  timestamptz not null default now(),
  primary key (upload, part)
);
