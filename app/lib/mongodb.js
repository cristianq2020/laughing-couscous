import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName =
  process.env.MONGODB_DB ||
  'LSBSurvey';

if (!uri) {
  throw new Error(
    'MONGODB_URI no configurado'
  );
}

let client;
let clientPromise;

if (!global._mongo) {
  client = new MongoClient(uri, {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000,
  });

  global._mongo = {
    client,
    promise: client.connect(),
  };
}

client = global._mongo.client;
clientPromise =
  global._mongo.promise;

export async function getDb() {
  try {

    const connection =
      await clientPromise;

    return connection.db(
      dbName
    );

  } catch (error) {

    global._mongo = null;

    throw error;
  }
}

export async function responsesCollection() {

  const db =
    await getDb();

  return db.collection(
    process.env
      .MONGODB_COLLECTION ||
      'survey_responses'
  );
}