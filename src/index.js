import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Homepage from './landing_page/home/Homepage';
import {BrowserRouter,Routes,Route} from "react-router-dom";

import AboutPage from './landing_page/about/AboutPage'
import Pricing from './landing_page/pricing/Pricing'
import ProductPage from './landing_page/product/ProductPage'
import SupportPage from './landing_page/support/SupportPage'
import NotFound from './landing_page/NotFound';

import LandingSignUp from './landing_page/signup/LandingSignup';

localhost
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <Routes>
<Route path='/' element={<Homepage/>}></Route>
<Route path='/signup' element={<LandingSignUp/>}></Route>
<Route path='/about' element={<AboutPage/>}></Route>
<Route path='/pricing' element={<Pricing/>}></Route>
<Route path='/products' element={<ProductPage/>}></Route>
<Route path='/support' element={<SupportPage/>}></Route>

<Route path='*' element={<NotFound/>}></Route>

  </Routes>
  </BrowserRouter>
);


