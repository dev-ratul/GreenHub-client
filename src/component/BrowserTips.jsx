import React from 'react';
import Navber from './Navber';
import { useLoaderData } from 'react-router';
import { WiDayHail } from 'react-icons/wi';
import TipsPage from '../pages/TipsPage';

const BrowserTips = () => {
    const data= useLoaderData()
    // console.log(data)
    return (
        <div >
            <header>
                <Navber></Navber>
            </header>
            <main className='max-w-[90%] mx-auto'>
                <h2  className='text-center p-10 text-2xl font-bold  rounded-2xl m-2'>Browser Tips...</h2>
                {
                    data.map(tips=> <TipsPage tips={tips} key={tips._id}></TipsPage>)
                }
            </main>
        </div>
    );
};

export default BrowserTips;