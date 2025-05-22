import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import React, { createContext } from 'react';
import { app } from '../Firebase/firebase.config';
import { GoogleAuthProvider } from 'firebase/auth/web-extension';

export const AuthContex= createContext()
const auth= getAuth(app)


const AuthProvider = ({children}) => {
    const provider= new GoogleAuthProvider()

    // register
    const register=(email, password)=>{
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // Login
    const login=(email, password)=>{
        return signInWithEmailAndPassword(auth, email, password)
    }

    // login with google
    const googleLogin=()=>{
        return signInWithPopup(auth, provider)
    }
    

    const authData={
        register,
        login,
        googleLogin,
        

    }

    return <AuthContex value={authData}>{children}</AuthContex>
};

export default AuthProvider;