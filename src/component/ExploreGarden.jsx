import React from 'react';
import { useLoaderData } from 'react-router';
import Navber from "./Navber";


const ExploreGarden = () => {
    const data= useLoaderData()
    return (
        <div>
      <header>
        <Navber></Navber>
      </header>
      
    </div>
    );
};

export default ExploreGarden;