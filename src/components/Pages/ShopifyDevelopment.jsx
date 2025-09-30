import React from 'react';
import Header2 from './../Common/Header2';
import Footer from './../Common/Footer';
import Footer2 from './../Common/Footer2';
// import Banner from './../Elements/Banner';
import PHPAbout from './../Elements/ShopifyDevelopment/ShopifyDevelopmentAbout';
import ShopifyBanner from './../Elements/ShopifyDevelopment/ShopifyBanner';
import PHPWhatWeDo from './../Elements/ShopifyDevelopment/ShopifyDevelopmentWhatWeDo';
import ShopifyDevelopmentWhyChooseUs from './../Elements/ShopifyDevelopment/ShopifyDevelopmentWhyChooseUs';
import PHPService from './../Elements/ShopifyDevelopment/ShopifyDevelopmentService';
import SMOServices from './../Elements/ShopifyDevelopment/ShopifyDevelopmentServices';
import Testimonials from './../Elements/Testimonials';
import CommenEnquiry from './../Elements/CommenEnquiry';

import ShopifyDevelopmentBrand from './../Elements/ShopifyDevelopment/ShopifyDevelopmentBrand';

var bnrimg = require('./../../images/banner/web-development-banner.jpg');

class Service1 extends React.Component {
    render() {
        return (
            <>
                <Header2 />
                <div className="page-content">
                    <ShopifyBanner/>
                    <PHPAbout />
                    <PHPService />
                    <ShopifyDevelopmentWhyChooseUs />
                    <ShopifyDevelopmentBrand/>
                    <CommenEnquiry/>
                    <Testimonials/>
                </div>
                <Footer />
                <Footer2/>
            </>
        );
    };
};

export default Service1;