import React from 'react';
import { NavLink } from 'react-router-dom';
import Header2 from './../Common/Header3';
import Footer2 from './../Common/Footer2';
import Banner from './../Elements/CaseStudy/Banner';
import ImageGallery from 'react-image-gallery';
import '../../../node_modules/react-image-gallery/styles/css/image-gallery.css';



var bnrimg = require('./../../images/banner/5.jpg');
// Fallback to prevent no-undef when mapping below
const realstate = [];

class ShopDetail extends React.Component {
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
        return (
            <>
               <Header2 />
<div className="page-content">
    <Banner />
    {/* SHOP DETAIL SECTION START */}
    <div className="section-full p-t80 p-b50 mobile-page-padding back-ground-color">
        <div className=" woo-entry">
            {/* TABS CONTENT START */}


            <div className="product-full-detail m-b30">
                <div className="sx-tabs tabs-default">
                            {/*<ul className="nav nav-tabs">
                                <li><a data-toggle="tab" href="#web-design-19" className="active">Real Estate</a></li>
                                <li><a data-toggle="tab" href="#developement-19">Medical</a></li>
                                <li><a data-toggle="tab" href="#developement-20">Education</a></li>
                                
                                <li><a data-toggle="tab" href="#developement-22">e-Commerce</a></li>
                                
                                <li><a data-toggle="tab" href="#developement-24">Logistics</a></li>
                                <li><a data-toggle="tab" href="#developement-25">Industry</a></li>
                            </ul>*/}
                            <div className="tab-content">
                                <div id="web-design-19" className="tab-pane active">
                                    <div className="container">
                                        {/* GOOGLE MAP & CONTACT FORM */}
                                        <div className="section-content">
                                            {/* CONTACT FORM*/}
                                            <div className="row">
                                                {/* ABOUT COMPANY */} {/* USEFUL LINKS */} 
                                            {realstate.map((item, index) => (
                                                <div className="col-lg-6 col-md-6 col-sm-6">
                                                    <div className="case-sudia">
                                                        <NavLink to={item.URL}>
                                                            <img src={item.image} alt="" />
                                                            <div className="overlay"></div>
                                                            <div className="sdsf687878">
                                                                <h4 className="m-t0">{item.title}</h4>
                                                                <p>{item.category}</p>
                                                             <div className="scvnvnlkj"><NavLink to={item.URL} className="hbutton123"> View Details </NavLink></div> 
                                                            </div>
                                                        </NavLink>
                                                    </div>
                                                </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                
                                
                            </div>
                        </div>
            </div>
            {/* TABS CONTENT START */} {/* TITLE START */}
        </div>
    </div>
    {/* SHOP DETAIL SECTION END */}
</div>
<Footer2 />


            </>
        );
    };
};

export default ShopDetail;