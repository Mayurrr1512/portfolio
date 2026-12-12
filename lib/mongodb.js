import { MongoClient } from 'mongodb';

// Reuse one client across hot reloads and serverless invocations.
let clientPromise = globalThis._mongoClientPromise;

export function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  if (!clientPromise) {
    clientPromise = new MongoClient(uri).connect();
    globalThis._mongoClientPromise = clientPromise;
  }
  return clientPromise.then((c) => c.db(process.env.MONGODB_DB || 'portfolio'));
}
