import React from 'react';
import { NavLink } from 'react-router-dom';
import ReactPlayer from 'react-player';

var bgimg1 = require('./../../../images/testimonials/Sana-Singh-Review-1-1-140x140@2x.jpg');

class About3 extends React.Component {
    render() {
        return (
            <>
                <div className={`${this.props.bgcolor} section-full mobile-page-padding p-b50 p-t80 back-ground-color`}>
                    <div className="container-fluid">
                        <div className="section-content">
                         <div className="container">
                             
                        <div className="qpqq">
                          
                            <div className="row">
                            
                                <div className="col-xl-6 col-lg-12 col-md-12">
                                    <div className="section-head">
                                <div className="sx-separator-outer">
                                    <div className="">
                                        <h3 className="">Top-Notch Lead Generation Services</h3>
                                        
                                    </div>
                                    <ul className="alal">
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> Trionfo IT modifies your website and adds forms and other tools to capture email information of the people interested in your business</li>
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> Through Lead Generation Services , we set up the system that notifies new leads about your attractive offers so that they are converted into buyers</li>
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> We design email and newsletter templates designing services</li>
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> We also assist our customers through email delivery system in sending thousands of emails daily without getting marked as a spammer</li>
                                        

                                    </ul>
                                    <ul className="">
                                        <li><div class="client-logo-pic1">
                                                <div className="text-left">
                                            <NavLink to="#" className="site-button btn-half"><span>Get Start</span></NavLink>
                                        </div>
                                            </div></li>
                                        
                                        
                                    </ul>
                                </div>
                            </div>
                                </div>
                                <div className="col-xl-6 col-lg-12 col-md-12">
                                    <div className="m-b30 bg-white">
                                        
                                        <div className="number-block-one  animate-in-to-top fgghhjkhjjg">
                                        <img src={require('./../../../images/projects/307032-P9IOMV-377-01.png')} alt="" />

                                        
                                    </div>
                                        
                                    </div>
                                </div>
                                
                                
                                </div>
                                
                        </div>
                       
                         </div>
                    </div>
                </div>
                </div>
                
            </>
        );
    }
};

export default About3;