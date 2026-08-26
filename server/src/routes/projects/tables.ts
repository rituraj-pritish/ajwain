import { insertIntoTable, selectFromTable } from "@/db/postgres.js"

const TABLES = {
  PROJECTS: 'projects',
  USER_PROJECTS: 'user_projects'
}

export const insertIntoProjects = (data, columns) => {
  return insertIntoTable(TABLES.PROJECTS, data, columns)
}

export const insertIntoUserProjects = (data, columns) => {
  return insertIntoTable(TABLES.USER_PROJECTS, data, columns)
}

export const selectFromUserProjects = (data, columns) => {
  return selectFromTable(TABLES.USER_PROJECTS, data, columns)
}