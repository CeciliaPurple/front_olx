import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import {
    getAuth,
    googleAuthProvider,
    signInWithPopup,
    signOut
} from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCmPSX6a4s6FBjLoQnlt4qGvxeAkGgNbT4",
  authDomain: "mcologin-1eb70.firebaseapp.com",
  projectId: "mcologin-1eb70",
  storageBucket: "mcologin-1eb70.firebasestorage.app",
  messagingSenderId: "178888014979",
  appId: "1:178888014979:web:94c9240a16b0fe0077efb6",
  measurementId: "G-T9NJLDFY0M"
};

// Initialize Firebase
const app = !getApps().length ?  initializeApp(firebaseConfig): getApp();

let analytics;
if (typeof window != 'undefined') {
    isSupported().then((yes) => {
        if (yes) analytics = getAnalytics(app)
    })
}

//criar a autenticação com o google
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export async function signInWithGooglePopup() {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        return result.user;
    }catch (error) {
        console.error('Erro no login:', error);
        throw error;
    }
}

//encerrar o login
export async function logout() {
    try {
        await signOut(auth);
    }catch (error) {
        console.error('Erro ao sair:', error);
        throw error;
    }
}

export {auth, googleProvider, app, analytics}