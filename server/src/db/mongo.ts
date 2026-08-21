import { Collection, MongoClient, type Document } from 'mongodb';
import { mongo } from './index.js';

const MONGODB_URI = process.env.MONGODB_URI!;
const MONGODB_DATABASE = process.env.MONGODB_DATABASE;

if(!MONGODB_URI) throw new Error('mongo connection uri "MONGODB_URI" is missing')

const client = new MongoClient(MONGODB_URI)
const db = client.db(MONGODB_DATABASE)

export const getCollection = (collection: string) => mongo.collection(collection)

export const addToCollection = <Doc extends Document>(
  collection: Collection<Doc>,
  document: Doc
) => {
  return  collection.insertOne(document)
}

export const findOneInCollection = <Doc extends Document>(
  collection: Collection<Doc>,
  document: Doc
) => {
  return  collection.findOne(document)
}

export const updateOneInCollection = <Doc>(
  collection: Collection<Doc>,
  filter: Partial<Doc>,
  document: Doc
) => {
  return  collection.updateOne(filter, {$set: document})
}

export const deleteOneInCollection = (collection: Collection, filter) => {
  return collection.deleteOne(filter)
}

export default db
