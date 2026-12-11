// Firebase 설정 파일
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase 설정값
const firebaseConfig = {
  // 키를 저장소에 직접 적지 않습니다. Vercel 환경변수 VITE_FIREBASE_API_KEY 에 등록하세요.
  apiKey: (import.meta as any).env.VITE_FIREBASE_API_KEY || '',
  authDomain: "connection-4df71.firebaseapp.com",
  projectId: "connection-4df71",
  storageBucket: "connection-4df71.firebasestorage.app",
  messagingSenderId: "640050157914",
  appId: "1:640050157914:web:e337c442b6533366c07b63"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);

// Firestore 데이터베이스
export const db = getFirestore(app);

export default app;
