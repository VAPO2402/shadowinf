import React from 'react';
import Header2 from './../Common/Header3';
import Footer from './../Common/Footer';
import Footer2 from './../Common/Footer2';
import WebBanner from './../Elements/GraphicsDesign/WebBanner';
import WebWebSiteTech from './../Elements/GraphicsDesign/WebWebSiteTech';
import WebWebSiteProcess from './../Elements/GraphicsDesign/WebWebSiteProcess';
import WebTypeDesign from './../Elements/GraphicsDesign/WebTypeDesign';
import WebAbout from './../Elements/GraphicsDesign/WebAbout';
import WebWhyChooseUs from './../Elements/GraphicsDesign/WebWhyChooseUs';
import Webclient from './../Elements/GraphicsDesign/Webclient';
import Testimonials from './../Elements/Testimonials';
import WebCustomPlan from './../Elements/GraphicsDesign/WebCustomPlan';
import CommenEnquiry from './../Elements/CommenEnquiry';

var bnrimg = require('./../../images/banner/web-development-banner.jpg');

class Service1 extends React.Component {
    render() {
        return (
            <>
                <Header2 />
                <div className="page-content">
                    <WebBanner/>
                    <WebAbout/>
                    <WebTypeDesign />
                    {/*<WebWebSiteProcess />*/}
                    <WebWhyChooseUs />
                    <Webclient /> 
                    <CommenEnquiry />
                    <Testimonials/>
                </div>
               
                 <Footer2 />
            </>
        );
    };
};

export default Service1;