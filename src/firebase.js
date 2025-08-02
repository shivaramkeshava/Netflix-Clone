
import { initializeApp } from "firebase/app";
import {
     createUserWithEmailAndPassword, 
    getAuth,
     signInWithEmailAndPassword, 
     signOut} from "firebase/auth";
import { 
    addDoc,
     collection,
     getFirestore } from "firebase/firestore";
import { toast } from "react-toastify";


const firebaseConfig = {
  apiKey: "AIzaSyBZ40rn77CwOK_9nU3zW686wwQCDftxAZk",
  authDomain: "netflix-clone-e3791.firebaseapp.com",
  projectId: "netflix-clone-e3791",
  storageBucket: "netflix-clone-e3791.firebasestorage.app",
  messagingSenderId: "956085676736",
  appId: "1:956085676736:web:05d27acc48584491ff9b25"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const  signup = async (name , email , password)=>{
     try {
      const res =  await createUserWithEmailAndPassword(auth,email , password);
      const user = res.user;
      await addDoc(collection(db,"user"),{
        uid:user.uid,
        name,
        authprovider: "local",
        email,
      })
     } catch (error) {
        console.log(error);
       toast.error(error.code.split('/')[1].split('-').join(" "));
     }
    }

     const login = async (email,password)=>{
      try {
        await signInWithEmailAndPassword(auth , email ,password);
      } catch (error) {
        console.log(error);
        toast.error(error.code.split('/')[1].split('-').join(" "));
      }
     }

     const logout = ()=>{
        signOut(auth);
     }

     export {auth ,db , login , signup ,logout}
