import { insertInto, selectFrom } from "@/db/postgres.js"

const TABLES = {
  PROJECTS: 'projects',
  USER_PROJECTS: 'user_projects'
}

export const insertIntoProjects = (data) => {
  return insertInto(TABLES.PROJECTS, data)
}

export const insertIntoUserProjects = (data) => {
  return insertInto(TABLES.USER_PROJECTS, data)
}

export const selectFromUserProjects = data => {
  return selectFrom(TABLES.USER_PROJECTS, data)
}