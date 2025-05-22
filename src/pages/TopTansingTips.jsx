import React from 'react';
import Featured from '../component/Featured ';
import { Outlet, useLoaderData } from 'react-router';
import TandingTips from './TandingTips';

const TopTansingTips = () => {
    const data= useLoaderData()
    console.log(data)
    return (
        <div className='space-y-3 py-3'>
            {
                data.map(tips=> <TandingTips key={tips._id} tips={tips}></TandingTips>)
            }
        </div>
    );
};

export default TopTansingTips;