import React, { use } from 'react';
import { AuthContex } from './AuthProvider';
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {

    const {user}= use(AuthContex)
    const location= useLocation()

    if(user){
        return children;
    }
    return <Navigate state={location.pathname} to={"/auth/login"}></Navigate>
    
    
};

export default PrivateRoute;