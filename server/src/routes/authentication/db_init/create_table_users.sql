create table if not exists users (
  id int generated always as identity primary key,
  name text not null,
  email text unique not null,
  password text not null
);