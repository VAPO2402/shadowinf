import React from 'react';
import { NavLink } from 'react-router-dom';
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import ReactPlayer from 'react-player';

var bgimg1 = require('./../../images/background/shape-bg.png');

class Blog2 extends React.Component {
    render() {
        const options = {
            loop: true,
            autoplay: true,
            autoplayTimeout: 2000,
            margin: 30,
            nav: true,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
            items: 1,
            dots: false,
            animateOut: 'fadeOut',
        };
        return (
            <>
            <div className="p-t80 p-b50 color-change " style={{ backgroundImage: 'url(' + bgimg1 + ')' }}>
                <div className="container">
                   <div className="row">
                      <div className="col-lg-5">
                        <h1 className="wfgrbwe">Let us <br/>manage your projects<br/> end-to-end</h1>
                     </div>
                     <div className="col-lg-7">
                    <div className="poiuytr">
                        <h1>We can build your<br/> product end to end</h1>
                        <h5><i class="fa-sharp fa-solid fa fa-angle-double-right" aria-hidden="true"></i> Get us onboard to plan, design, develop, test and deploy your product with
                            100% transparency. </h5>
                        <h5><i class="fa-sharp fa-solid fa fa-angle-double-right" aria-hidden="true"></i> Project-centric plan and pricing.</h5>
                        <h5><i class="fa-sharp fa-solid fa fa-angle-double-right" aria-hidden="true"></i> Works best for startups, businesses and enterprises.</h5>
                    </div>
                    </div>
                  </div>
             </div>
            </div>
                
                <div className="modal fade" id="myModal2" role="dialog">
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <ReactPlayer url='https://www.youtube.com/watch?v=Oy2QIiSQT2U' />
                        </div>
                    </div>
                </div>
            </>
        );
    }
};

export default Blog2;