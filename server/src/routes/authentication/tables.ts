import { 
  insertIntoTable, 
  selectFromTable
} from "@/db/postgres.js"

export type User = {
  id: number,
  name: string,
  email: string,
  password: string
}

export const TABLES = {
  USERS: 'users'
}

export const insertIntoUsers = (data: Omit<User, 'id'>, columns: Partial<User>) => {
  return insertIntoTable(TABLES.USERS, data, columns)
}

export const selectFromUsers = (data: User) => {
  return selectFromTable(TABLES.USERS, data)
}