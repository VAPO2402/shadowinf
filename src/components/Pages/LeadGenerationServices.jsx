import React from 'react';
import Header2 from './../Common/Header2';
import Footer from './../Common/Footer';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/Banner';
import LeadAbout from './../Elements/LeadGeneration/LeadAbout';
import LeadClient from './../Elements/LeadGeneration/LeadClient';
import WebSiteProcess from './../Elements/WebSiteProcess';
import SMOService from './../Elements/LeadGeneration/SMOService';
import SMOServices from './../Elements/SMO/SMOServices';
import LeadTestimonial from './../Elements/LeadGeneration/LeadTestimonial';
import ClientsLogo2 from './../Elements/ClientsLogo2';
import CustomPlan from './../Elements/CustomPlan';
import SocialMediaIcon from './../Elements/SocialMediaIcon';

var bnrimg = require('./../../images/banner/web-development-banner.jpg');

class Service1 extends React.Component {
    render() {
        return (
            <>
                <Header2 />
                <div className="page-content">
                    <Banner title="Lead Generation" 
                    pagename="Lead Generation"
                    description="Figure out things on a single click! Just hit below and get detailed SEO audit reports" bgimage={bnrimg}/>
                    <LeadAbout />
                    <SMOService />
                    <LeadClient />
                    <LeadTestimonial />
                </div>
                <Footer />
                <Footer2/>
            </>
        );
    };
};

export default Service1;