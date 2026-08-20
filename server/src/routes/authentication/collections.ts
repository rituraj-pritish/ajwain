import { addToCollection, findOneInCollection } from "@/db/mongo.js";
import type { Document, WithId } from "mongodb";


type Session = WithId<Document> & {
  email: string;
  starts_at: string;
  ends_at: string;
}

export const COLLECTIONS = {
  SESSIONS: 'sessions'
}

export const addToSessions = (doc: Omit<Session, '_id'>) => {
  return addToCollection<Omit<Session, '_id'>>(COLLECTIONS.SESSIONS, doc)
}

export const findOneInSessions = (doc: Partial<Session>): Promise<Session | null> => {
  return findOneInCollection(COLLECTIONS.SESSIONS, doc)
}