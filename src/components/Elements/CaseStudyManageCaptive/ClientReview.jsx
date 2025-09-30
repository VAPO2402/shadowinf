
import React from "react";
import { NavLink } from "react-router-dom";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import ReactPlayer from "react-player";


var bgimg1 = require("./../../../images/bacgarref.png");

class Blog2 extends React.Component {
  render() {
    const options = {
      loop: true,
      autoplay: true,
      autoplayTimeout: 2000,
      margin: 30,
      nav: true,
      navText: [
        '<i class="fa fa-angle-left"></i>',
        '<i class="fa fa-angle-right"></i>',
      ],
      items: 1,
      dots: false,
      animateOut: "fadeOut",
    };
    return (
      <>
        <div className="section-full mobile-page-padding p-t80 p-b50 ertyu45 fscs1213098">
          <div className="container">
            {/* TITLE START */}
            {/* TITLE END */}
            {/* IMAGE CAROUSEL START */}
            <div className="section-content">
              <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12">
                  {/* COLUMNS 2 */}
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <img className="technology-img home-tech" src={require("./../../../images/locationpagesimages/tick-with-pencil-illustration.png")} alt="" />
                    <div className="sx-post-info rtrtrtqw1 bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="case-banner">
                          <h2 class="ert678">Client's Review</h2>
                        </div>
                      </div>
                      <div className="">
                        <p>
                        "Partnering with Shadow Infosystem for SEO was one of the best decisions we made for our digital presence. Their team brought structure, strategy, and technical expertise to the table—optimizing our website, improving keyword rankings, and boosting organic traffic steadily. What stood out was their detailed reporting, clear communication, and consistent performance tracking. We've seen measurable growth in visibility and lead quality. Highly recommended for any business serious about SEO."

                        
                        </p>
                      </div>
                      <div className="">
                      <h6>Neha Tripathi(Team Manage Captive Solutions)</h6>
                      {/* <p><b>Team Manage Captive Solutions</b></p> */}
                        </div>

                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  {/* COLUMNS 2 */}
                  <div className="blog-post blog-lg date-style-3 block-shadow">
             
                    <div className="sx-post-info rtrtrtqw1 bg-white servdert-one1">
                    <div className=" bg-white ">
                      
                      <img
                        src={require("./../../../images/managecaptive/Neha.webp")}
                        className="cnjf-cade_1"
                        alt="Shadow"
                      />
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
}

export default Blog2;
