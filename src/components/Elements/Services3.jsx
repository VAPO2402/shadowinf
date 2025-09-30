import React from 'react';
import { NavLink } from 'react-router-dom';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

const services = [
    {
       
        title: 'Healthcare',
        // flaticon: 'flaticon-sketch',
        description: 'Project management is the process by which our team plans and executes your project. We will develop it...',
        image: require('./../../images/services/service-projects/young-handsome-physician-medical-robe-with-stethoscope.jpg'),

    },
    {
        
        title: 'Education',
        // flaticon: 'flaticon-stairs',
        description: 'Project management is the process by which our team plans and executes your project. We will develop it...',
        image: require('./../../images/services/service-projects/front-view-stacked-books-graduation-cap-ladders-education-day.jpg'),
    },
    {
        
        title: 'E-commerce',
        // flaticon: 'flaticon-window',
        description: 'Project management is the process by which our team plans and executes your project. We will develop it...',
        image: require('./../../images/services/service-projects/download (1).jpg'),
    },
    {
        
        title: 'Business',
        // flaticon: 'flaticon-skyline',
        description: 'Project management is the process by which our team plans and executes your project. We will develop it...',
        image: require('./../../images/services/service-projects/showing-cart-trolley-shopping-online-sign-graphic.jpg'),
    },
    {
        
        title: 'Sports',
        // flaticon: 'flaticon-bed',
        description: 'Project management is the process by which our team plans and executes your project. We will develop it...',
        image: require('./../../images/services/service-projects/Accessible_activities.2e16d0ba.fill-720x405.jpg'),
    },
    {
        
        title: 'Travel',
        // flaticon: 'flaticon-door',
        description: 'Project management is the process by which our team plans and executes your project. We will develop it...',
        image: require('./../../images/services/service-projects/travel-world-1.jpg'),
    }
]

var bgimg1 = require('./../../images/background/cross-line2.png');

class Services3 extends React.Component {
    render() {
        const options = {
            loop:true,
            autoplay:true,
            center: false,
            margin:0,
            nav: true,
            dots: false,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
            responsive:{
                0:{
                    items:1
                },
                640:{
                    items:2
                },			
                768:{
                    items:2
                },			
                991:{
                    items:3
                }	
            }
        };
        return (
            <>
                <div className="section-full mobile-page-padding p-t80 bg-white bg-change-section">
                        <div className="container">
                            {/* TITLE START */}
                            <div className="section-head">
                                <div className="sx-separator-outer separator-center">
                                    <div className="color-change" >
                                       <h3 className="">Our <spam>Industry Wise</spam> Solutions</h3>
                                    </div>
                                </div>
                            </div>
                            {/* TITLE END */}
                        </div>
                        <OwlCarousel className="owl-carousel service-slider-two owl-btn-vertical-center" {...options}>
                        {services.map((item, index) => (
                            <div className="item" key={index}>
                            <div className="bgcall-block d-flex flex-wrap justify-content-center align-content-end bg-cover overlay-wraper" style={{ backgroundImage: 'url(' + item.image + ')' }}>
                                    <div className="overlay-main bg-black opacity-05" />
                                    <div className="bg-content-mid-outer">
                                        <div className="bg-content-mid">
                                            <div className="sx-icon-box-wraper center text-white">
                                                <div className="icon-lg m-b15">
                                                    <span className="icon-cell"><i className={item.flaticon} /></span>
                                                </div>
                                                <div className="icon-content">
                                                <p>{item.description}</p>
                                                    <h4 className="sx-tilte"> 
                                                    <NavLink to={"/services-detail"}  className="sx-text-white"> {item.title}</NavLink>
                                                    </h4>

                                                </div>
                                            </div>
                                            <span className="bgcall-block-number">{item.count}</span>
                                            <div className="bg-overlay" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </OwlCarousel>
                    </div>
            </>
        );
    }
};

export default Services3;