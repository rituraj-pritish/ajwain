
create table if not exists user_projects (
  user_id int references users(id),
  project_id int references projects(id),
  primary key (user_id, project_id)
);