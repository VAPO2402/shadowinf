import React from 'react';
import { NavLink } from 'react-router-dom';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';

const projects = [
    { image: require('./../../images/client-logo/Angular-JS.png') },
    { image: require('./../../images/client-logo/nord-js.png') },
    { image: require('./../../images/client-logo/React-JS.png') },
    { image: require('./../../images/client-logo/net-1.png') },
    { image: require('./../../images/client-logo/php.webp') },
    { image: require('./../../images/client-logo/laravel-2.png') },
    { image: require('./../../images/client-logo/woocommerce-1.png') },
    { image: require('./../../images/client-logo/magento.webp') },
    { image: require('./../../images/client-logo/shopify-1.png') },
    { image: require('./../../images/client-logo/joomla-1.webp') },
    { image: require('./../../images/client-logo/wordpress-1 (1).png') }
]

const projects1 = [
    { image: require('./../../images/client-logo/magento.webp') },
    { image: require('./../../images/client-logo/shopify-1.png') },
    { image: require('./../../images/client-logo/joomla-1.webp') },
    { image: require('./../../images/client-logo/wordpress-1 (1).png') },
    { image: require('./../../images/client-logo/Angular-JS.png') },
    { image: require('./../../images/client-logo/nord-js.png') },
    { image: require('./../../images/client-logo/React-JS.png') },
    { image: require('./../../images/client-logo/net-1.png') },
    { image: require('./../../images/client-logo/php.webp') },
    { image: require('./../../images/client-logo/laravel-2.png') },
    { image: require('./../../images/client-logo/woocommerce-1.png') }
    
     
      
]
var bgimg1 = require('./../../images/background/cross-line2.png');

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
                640:{
                    items:2,
                    margin:15
                },
                800:{
                    items:3,
                    margin:20,
                }     
                
            }
        };
        return (
            <>
                <div className="section-full inner-page-padding">
                    <div className="container-fluid">
                        <div className="section-content">
                            {/* TITLE START */}
                            <div className="section-head">
                                <div className="sx-separator-outer separator-left">
                                    <div className="ertyui">
                                        <h4 className="">Technology </h4>
                                    </div>
                                </div>
                            </div>
                            {/* TITLE END */}
                            <div className="work-carousel-outer">
                                <OwlCarousel className="owl-carousel mfp-gallery project-carousel project-carousel4 owl-btn-vertical-center" {...options}>
                                    {projects.map((item, index) => (
                                        <div key={index} className={`${item.filter} item fadingcol overflow-hide`}>
                                            <div className="sx-box">
                                                <div className="">
                                                    <img src={item.image} alt="" />
                                                </div>
                                                
                                                
                                            </div>
                                        </div>
                                    ))}
                                </OwlCarousel>
                                <br/>
                                <OwlCarousel className="owl-carousel mfp-gallery project-carousel project-carousel4 owl-btn-vertical-center" {...options}>
                                    {projects1.map((item, index) => (
                                        <div key={index} className={`${item.filter} item fadingcol overflow-hide`}>
                                            <div className="sx-box ">
                                                <div className="">
                                                    <img src={item.image} alt="" />
                                                </div>
                                                
                                                
                                            </div>
                                        </div>
                                    ))}
                                </OwlCarousel>


                            </div>
                            <div class="client-logo-pic1 ertyui">
                                                <div className="text-left">
                                            <NavLink to="#" className="site-button btn-half"><span>More About <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/></svg></span></NavLink>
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