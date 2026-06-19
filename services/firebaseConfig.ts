import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
  apiKey: 'AIzaSyDybGJI19WNCyP7TfXfcmTSXRlxkUX5zro',
  authDomain: 'futuro-em-conta-302b8.firebaseapp.com',
  databaseURL: 'https://futuro-em-conta-302b8-default-rtdb.firebaseio.com',
  projectId: 'futuro-em-conta-302b8',
  storageBucket: 'futuro-em-conta-302b8.firebasestorage.app',
  messagingSenderId: '190510188248',
  appId: '1:190510188248:web:eaa2258f3f041a6edd39ad',
};

const app = initializeApp(firebaseConfig);
export const database = getDatabase(app);