import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../component/Navber';
import Navber from '../component/Navber';


const HomeLayout = () => {
    return (
        <div>
            <header>
                <Navber></Navber>
            </header>
            <main>
                <Outlet></Outlet>
            </main>
            <footer>

            </footer>
        </div>
    );
};

export default HomeLayout;