import React from 'react';
import Navber from '../../components/Header/Navber';
import { Outlet } from 'react-router';
import Footer from '../../components/Footer/Footer';

const Root = () => {
    return (
        <div className='max-w-6xl mx-auto'>
            <Navber></Navber>
           <main className="min-h-[calc(100vh-290px)]">
            <Outlet></Outlet>
           </main>
            <Footer></Footer>
        </div>
    );
};

export default Root;