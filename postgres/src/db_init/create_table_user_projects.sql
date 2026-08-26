
create table if not exists user_projects (
  email text references users(email),
  project_id int references projects(id),
  primary key (email, project_id)
);