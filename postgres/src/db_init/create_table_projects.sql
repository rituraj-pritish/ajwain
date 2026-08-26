create table if not exists projects (
  id int generated always as identity primary key,
  name text not null,
);
