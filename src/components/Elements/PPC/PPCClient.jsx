import React from 'react';
import { NavLink } from 'react-router-dom';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

const projects = [
    { image: require('./../../../images/client-logo/mortarboard.png'),
    title: 'Education', },
    { image: require('./../../../images/client-logo/checklist.png'),
    title: 'Logistics', },
    { image: require('./../../../images/client-logo/medical-check.png'),
    title: 'Medical', },
    { image: require('./../../../images/client-logo/property.png'),
    title: 'Real state', },
    { image: require('./../../../images/client-logo/online-shop (1).png'),
     title: 'e-Commerces', },
    { image: require('./../../../images/client-logo/cosmetics (1).png'),
     title: 'Cosmetics', },
     { image: require('./../../../images/client-logo/factory.png'),
     title: 'Industry', }
    
]

var bgimg1 = require('./../../../images/background/cross-line2.png');

class Projects4 extends React.Component {
    componentDidMount() {
        function loadScript(src) {

            return new Promise(function (resolve, reject) {
                var script = document.createElement('script');
                script.src = src;
                script.addEventListener('load', function () {
                    resolve();
                });
                script.addEventListener('error', function (e) {
                    reject(e);
                });
                document.body.appendChild(script);
                document.body.removeChild(script);
            })
        };

        loadScript('./assets/js/custom.js');

    };
    render() {
        const options = {
            loop:true,
            autoplay:true,
            center: false,
            items:3,
            margin:40,
            nav:false,
            dots: false,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
            responsive:{
                0:{
                    items:1,
                    margin:15
                },
                240:{
                    items:2,
                    margin:15
                },
                440:{
                    items:3,
                    margin:15
                },
                600:{
                    items:4,
                    margin:20,
                },
                800:{
                    items:5,
                    margin:20,
                },
                1000:{
                    items:6,
                    margin:20,
                },
                1200:{
                    items:7,
                    margin:20,
                }      
                
            }
        };
        return (
            <>
                <div className="section-full inner-page-padding tech-animat p-b50">
                    <div className="container-fluid">
                        <div className="section-content">
                            <div className="container">
                                {/* TITLE START */}
                            <div className="section-head">
                                <div className="sx-separator-outer separator-center">
                                    <div className="ertyui">
                                        <h3 className="">Some Of The Brands We Work With</h3>
                                        {/*<h6>Always in lockstep with latest technologies</h6>*/}
                                    </div>
                                </div>
                            </div>
                            {/* TITLE END */}
                            <div className="work-carousel-outer">
                                <OwlCarousel className="owl-carousel mfp-gallery project-carousel project-carousel4 owl-btn-vertical-center" {...options}>
                                    {projects.map((item, index) => (
                                        <div key={index} className={`${item.filter} item fadingcol overflow-hide`}>
                                            <div className="sx-box">
                                                <div className="feegggggg">
                                                    <img src={item.image} alt="" />
                                                    <h5 className="sx-tilte etyreyrg">{item.title}</h5>
                                                </div>
                                                
                                                
                                            </div>
                                        </div>
                                    ))}
                                </OwlCarousel>
                                


                            </div>
                            </div>
                            


                        </div>

                    </div>
                </div>

            </>
        );
    }
};

export default Projects4;