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
                            <div className="col-xl-4 col-lg-12 col-md-12">
                                    <div className="m-b30 bg-white">
                                        
                                        <div className="number-block-one  animate-in-to-top fgghhjkhjjg">
                                        <img src={require('./../../../images/projects/540 [Converted]-01.png')} alt="" />

                                        
                                    </div>
                                        
                                    </div>
                                </div>
                                <div className="col-xl-8 col-lg-12 col-md-12">
                                    <div className="section-head">
                                <div className="sx-separator-outer">
                                    <div className="">
                                        <h3 className="">Supple And Productive Lead Generation Company</h3>
                                        
                                    </div>
                                    <ul className="alal">
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> Get Customer-Centric Websites</li>
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> Get Scalable Solutions for Revenue Growth</li>
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> Get SEO-Friendly Websites from the Word Go</li>
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> Get High-End Designs Incorporated with the Best Functionalities</li>
                                        <li><img src={require('./../../../images/icon/right-arrow.png')} alt="" /> Get Interactive Web Design Services for Customer Retention</li>

                                    </ul>
                                    <ul className="alal23">
                                        <li>User Friendly</li>
                                        <li>User Friendly</li>
                                        <li>Responsive</li>
                                        <li>scratch</li>
                                        <li>scratch</li>
                                    </ul>
                                </div>
                            </div>
                                </div>
                                
                                
                                </div>
                                
                        </div>
                        <div className="SEOform">
                            <form className="cons-contact-form2 form-transparent" method="post" action="#">
                            <div className="section-head">
                                    <div className="sx-separator-outer separator-center">
                                        <div className="bg-moving bg-repeat-x">
                                            <h4 className="">Get A Enquiry</h4>
                                            <p>Want To Drive More Organic Traffic And Leads? Call Us Now Explore the Hidden Potential Of Your Website.</p>
                                        </div>
                                    </div>
                                </div>
                                                            
                                                            <div className="row">
                                                            <div className="col-lg-3">
                                                                <div className="input input-animate">
                                                                
                                                                <input defaultValue="" type="text" name="username" id="name" placeholder="Enter Your Name" required />
                                                                <span className="spin" />
                                                            </div>
                                                            </div>
                                                            <div className="col-lg-3">
                                                                <div className="input input-animate">
                                                                
                                                                <input defaultValue="" type="email" name="username" id="email" placeholder="Enter Your Email" required />
                                                                <span className="spin" />
                                                            </div>
                                                            </div>
                                                            <div className="col-lg-4">
                                                                <div className="input input-animate">
                                                                
                                                                <input defaultValue="" type="phone" name="username" id="phone" placeholder="Enter Your Phone" required />
                                                                <span className="spin" />
                                                            </div>
                                                            </div>
                                                            <div className="col-lg-2">
                                                               <div class="client-logo-pic1">
                                                               <div className="text-left">
                                                               <NavLink to="#" className="site-button btn-half"><span>Submit</span></NavLink>
                                                               </div>
                                                               </div>
                                                            </div>
                                                            </div>
                                                            
                                                        </form>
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