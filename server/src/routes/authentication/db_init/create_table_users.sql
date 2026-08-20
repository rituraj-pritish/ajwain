create table if not exists users (
  id int generated always as identity primary key,
  name text,
  email text unique,
  password text
);