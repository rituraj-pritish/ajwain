import { addToCollection, deleteOneInCollection, findOneInCollection, getCollection, updateOneInCollection } from "@/db/mongo.js";
import type { Document, WithId } from "mongodb";


type Session = WithId<Document> & {
  email: string;
  starts_at: string;
  ends_at: string;
}

export const COLLECTIONS = {
  SESSIONS: 'sessions'
}


const collection = getCollection(COLLECTIONS.SESSIONS)

collection.createIndex({ "email": 1 }, { unique: true });

export const addToSessions = (doc: Omit<Session, '_id'>) => {
  return addToCollection<Omit<Session, '_id'>>(collection, doc)
}

export const findOneInSessions = (doc: Partial<Session>): Promise<Session | null> => {
  return findOneInCollection(collection, doc)
}

export const updateOneInSessions = (filter, document) => {
  return updateOneInCollection(collection, filter, document)
}

export const deleteOneInSessions = (filter) => {
  return deleteOneInCollection(collection, filter)
}