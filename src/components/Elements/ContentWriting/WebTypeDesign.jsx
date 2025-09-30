import React from 'react';
import { NavLink } from 'react-router-dom';

const services = [
    {
       
        title: 'Website/Mobile Website',
        image: require('./../../../images/icon/responsive-design.png'),
        description: 'We provide a range of architectural 3D modeling services to our customers to aid the design, planning and...',
    },
    {
        
        title: 'Custom Website Development',
        image: require('./../../../images/icon/responsive-design.png'),
        description: 'Analysis and planning services that help both the client and architects to work out the forthcoming project...',
    },
    {
        
        title: 'Wordpress Development',
        image: require('./../../../images/icon/responsive-design.png'),
        description: 'We offer comprehensive Architectural Engineering Services including Interior design, Master planning, 3D modeling...',
    },
    {
        
        title: 'Ecommerce Web Design',
        image: require('./../../../images/icon/responsive-design.png'),
        description: 'Project management is the process by which our team plans and executes your project. We will develop it...',
    },
    {
        
        title: 'Shopify Development',
        image: require('./../../../images/icon/responsive-design.png'),
        description: 'Our team also provides consultations on all architectural issues, even if you need specific info about working...',
    },
    {
       
        title: 'Application Maintenance',
        image: require('./../../../images/icon/responsive-design.png'),
        description: 'We combine Interior and Exterior Design services and often provide them as a single solution. It helps us...',
    }
]

var bgimg1 = require('./../../../images/background/cross-line2.png');

class Services1 extends React.Component {
    render() {

        return (
            <>
                <div className="section-full mobile-page-padding p-t80  p-b50 bg-gray">
                
                    <div className="section-content">
                        <div className="container">
                            {/* TITLE START */}
                            
                            {/* TITLE END */}
                            <div className="row">
                                {services.map((item, index) => (
                                    <div className="col-lg-4 col-md-6 col-sm-12 m-b30" key={index}>
                                        <div className="sx-icon-box-wraper  icon-count-2-outer">
                                            <div className="icon-count-2 bg-white">
                                                
                                                <div className="icon-xl inline-icon m-b5 scale-in-center">
                                                    <span className="icon-cell"><img src={item.image} alt="" /></span>
                                                </div>
                                                <div className="icon-content">
                                                    <h4 className="sx-tilte">{item.title}</h4>
                                                    <p>{item.description}</p>
                                                    <div className="text-left">
                                                        <NavLink to={"/services-detail"} className="site-button-link">Read More</NavLink>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="hilite-title text-left p-l50 text-uppercase">
                        <strong>Services</strong>
                    </div>
                </div>
            </>
        );
    }
};

export default Services1;