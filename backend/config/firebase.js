
import { cert, initializeApp } from "firebase-admin";

const firebaseCredentials = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;

if (!firebaseCredentials) {
  throw new Error(
    "FIREBASE_SERVICE_ACCOUNT_JSON is missing in environment variables"
  );
}

const serviceAccount = JSON.parse(firebaseCredentials);

export const app = initializeApp({
  credential: cert(serviceAccount)
});
