import React from 'react';
import Hero from './Hero';
import Awards from './awards';
import Stats from './Stats';
import Openaccount from '../Openaccount';
import Navbar from '../Navbar';
import Footer from '../Footer';
function Homepage() {
    return ( 
       <>
       <Navbar/>
       <Hero/>
<Awards/>
<Stats/>
<Openaccount/> 
<Footer/>
       </>
     );
}

export default Homepage;