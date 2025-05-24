import { createUserWithEmailAndPassword, getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { app } from '../Firebase/firebase.config';


export const AuthContex= createContext()
const auth= getAuth(app)


const AuthProvider = ({children}) => {
    const[loading, setLoading]= useState(true)
    const [user, setUser]= useState(null)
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

    // onStateChange
    useEffect(()=>{
        const unSubscribe=
            onAuthStateChanged(auth, (currectUser)=>
            {
                setUser(currectUser)
                setLoading(false)
            }
            )
        
        return ()=>{
            unSubscribe()
        }
    },[])
    
    // logout
    const logout=()=>{
        return signOut(auth)
    }

    // updateProfile
    const profileUpdate=(profileData)=>{
        return updateProfile(auth.currentUser, profileData)
    }
    

    const authData={
        loading,
        register,
        login,
        googleLogin,
        user,
        setUser,
        logout,
        profileUpdate
    }

    return <AuthContex value={authData}>{children}</AuthContex>
};

export default AuthProvider;