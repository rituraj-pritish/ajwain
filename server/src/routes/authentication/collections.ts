import { 
  addToCollection,
  findOneInCollection,
  updateOneInCollection, 
  deleteOneInCollection, 
} from "@/db/mongo.js";


type Session = {
  user_id: number;
  email: string;
  starts_at: string;
  ends_at: string;
}

export const COLLECTIONS = {
  SESSIONS: 'sessions'
}

// collection.createIndex({ "email": 1 }, { unique: true });

export const addToSessions = (body: Omit<Session, '_id'>) => {
  return addToCollection(COLLECTIONS.SESSIONS, body)
}

export const findOneInSessions = (filter: Partial<Session>): Promise<Session | null> => {
  return findOneInCollection(COLLECTIONS.SESSIONS, filter)
}

export const updateOneInSessions = (filter, data) => {
  return updateOneInCollection(COLLECTIONS.SESSIONS, filter, data)
}

export const deleteOneInSessions = (filter) => {
  return deleteOneInCollection(COLLECTIONS.SESSIONS, filter)
}