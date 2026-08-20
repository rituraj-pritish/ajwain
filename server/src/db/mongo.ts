import { MongoClient, type Document } from 'mongodb';
import { mongo } from './index.js';

const MONGODB_URI = process.env.MONGODB_URI!;
const MONGODB_DATABASE = process.env.MONGODB_DATABASE;

if(!MONGODB_URI) throw new Error('mongo connection uri "MONGODB_URI" is missing')

const client = new MongoClient(MONGODB_URI)
const db = client.db(MONGODB_DATABASE)

export const addToCollection = <Doc extends Document>(
  collection: string,
  document: Doc
) => {
  const col = mongo.collection(collection)
  return  col.insertOne(document)
}

export const findOneInCollection = <Doc extends Document>(
  collection: string,
  document: Doc
) => {
  const col = mongo.collection(collection)
  return  col.findOne(document)
}

export default db
