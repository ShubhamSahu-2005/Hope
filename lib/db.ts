import { MongoClient, Db, Collection } from 'mongodb'
import tls from "tls";
tls.DEFAULT_MIN_VERSION = "TLSv1.2";

let client: MongoClient
let db: Db

export async function getCollection(collectionName: string): Promise<Collection> {
  const db = await connectToDatabase()
  return db.collection(collectionName)
}

export async function connectToDatabase(): Promise<Db> {
  if (db) return db

  if (!process.env.MONGODB_URI) {
    throw new Error('Please add your MongoDB URI to .env.local')
  }

  try {
    client = new MongoClient(process.env.MONGODB_URI, {
      ssl: true,
      serverSelectionTimeoutMS: 8000,
    })
    await client.connect()

    db = client.db(process.env.MONGODB_DB_NAME || 'hope')
    await db.admin().ping()
    console.log('✅ Connected to MongoDB successfully')
    return db
  } catch (error) {
    console.error('❌ MongoDB connection error:', error)
    throw new Error('Failed to connect to MongoDB')
  }
}
