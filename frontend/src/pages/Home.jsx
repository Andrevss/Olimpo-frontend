import React from 'react';
import Header from '../components/Header';
import HeroBanner from '../components/HeroBanner';
import FeatureProduct from '../components/products/FeatureProduct';
import Footer from '../components/Footer';

const Home = () => {
    return (
        <div className='min-h-screen w-full flex flex-col'>
            <Header/>
            <HeroBanner />
            <section className='py-[45px]'>
                <FeatureProduct/>
            </section>
            <Footer />
        </div>
    );
};

export default Home;