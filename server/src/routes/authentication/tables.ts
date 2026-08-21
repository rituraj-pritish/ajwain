import { insertInto, selectFrom } from "@/db/postgres.js"

export type User = {
  id: number,
  name: string,
  email: string,
  password: string
}

export const TABLES = {
  USERS: 'users'
}

export const insertIntoUsers = <User>(data: Omit<User, 'id'>, returnStatement: string) => {
  return insertInto(TABLES.USERS, data, returnStatement)
}

export const selectFromUsers = <User>(data: User) => {
  return selectFrom(TABLES.USERS, data)
}