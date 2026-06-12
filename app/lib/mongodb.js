import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'lsb_survey';

let cached = global._mongo;
if (!cached) cached = global._mongo = { client: null, promise: null };

export async function getDb() {
  if (!uri) {
    throw new Error('Falta MONGODB_URI. Añádelo en las variables de entorno de Vercel.');
  }

  if (cached.client) return cached.client.db(dbName);

  if (!cached.promise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 10000,
    });
    cached.promise = client.connect();
  }

  cached.client = await cached.promise;
  return cached.client.db(dbName);
}

export async function responsesCollection() {
  const db = await getDb();
  const collection = db.collection(process.env.MONGODB_COLLECTION || 'survey_responses');
  await collection.createIndex({ createdAt: -1 });
  await collection.createIndex({ level: 1, createdAt: -1 });
  return collection;
}
