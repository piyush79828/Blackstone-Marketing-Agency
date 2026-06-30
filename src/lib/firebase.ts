import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  orderBy, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  User,
  createUserWithEmailAndPassword
} from 'firebase/auth';
import { INITIAL_BLOGS } from '../data';

const firebaseConfig = {
  apiKey: "AIzaSyD0LbfMSuhOWrnP7FIpvLH6yN5NUuNalQM",
  authDomain: "profound-bird-cnn32.firebaseapp.com",
  projectId: "profound-bird-cnn32",
  storageBucket: "profound-bird-cnn32.firebasestorage.app",
  messagingSenderId: "776042765594",
  appId: "1:776042765594:web:b616ffb2cadc759b0ea0a3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with specific database ID
export const db = getFirestore(app, "ai-studio-e0f3d7bd-7bdf-49b3-94cf-f98e21cceb51");

// Initialize Auth
export const auth = getAuth(app);

// Simple connection test
export async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firebase Firestore connected successfully.");
  } catch (error) {
    console.warn("Firestore connection check:", error);
  }
}
testConnection();

// Auto seed blog posts to firestore if they do not exist
export async function seedBlogsIfEmpty() {
  try {
    const blogsCol = collection(db, 'blogs');
    const qSnapshot = await getDocs(blogsCol);
    if (qSnapshot.empty) {
      console.log("Seeding initial blogs to Firestore...");
      for (const blog of INITIAL_BLOGS) {
        await addDoc(blogsCol, {
          title: blog.title,
          excerpt: blog.excerpt,
          content: blog.content,
          category: blog.category,
          author: blog.author,
          image: blog.image,
          readTime: blog.readTime,
          date: blog.date,
          views: blog.views,
          status: 'published',
          createdAt: serverTimestamp()
        });
      }
      console.log("Seeding completed successfully.");
    }
  } catch (error) {
    console.error("Error seeding blogs:", error);
  }
}
