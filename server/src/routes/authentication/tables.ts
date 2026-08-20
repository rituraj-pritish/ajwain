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

export const insertIntoUsers = <User>(data: Omit<User, 'id'>) => {
  return insertInto(TABLES.USERS, data)
}

export const selectFromUsers = <User>(data: User) => {
  return selectFrom(TABLES.USERS, data)
}