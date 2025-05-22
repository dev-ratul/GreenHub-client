import React from 'react';
import { useLoaderData } from 'react-router';
import FeaturedGardenerUsers from '../pages/FeaturedGardenerUsers';

const FeaturedGardeners = () => {
    const data= useLoaderData()
    console.log(data)
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 py-5'>
            {
                data.map(users=> <FeaturedGardenerUsers users={users} key={users._id}></FeaturedGardenerUsers>)
            }
        </div>
    );
};

export default FeaturedGardeners;