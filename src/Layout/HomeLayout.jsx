import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../component/Navber';
import Navber from '../component/Navber';
import Footer from '../component/Footer';
import Header from '../component/Header';
import Slider from '../component/Slider';



const HomeLayout = () => {
    return (
        <div>
            <header>
                <Header></Header>
                <main  className='max-w-[85%] mx-auto'>
                    <Slider></Slider>
                </main>
            </header>
            <main className='max-h-8xl'>
                <Outlet></Outlet>
            </main>
            <footer>
                <Footer></Footer>
            </footer>
        </div>
    );
};

export default HomeLayout;