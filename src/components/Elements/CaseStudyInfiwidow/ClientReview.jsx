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
                          “Your team clearly has a strong understanding of our
                          target audience and has been able to effectively engage
                          with them through creative and relevant content. The
                          results and we’ve seen a significant increase in website traffic
                          and engagement on our social media platforms.”
                        
                        </p>
                      </div>
                      <div className="">
                      <h6>Bhupesh Sharma</h6>
                      <p><b>Infiwindow</b></p>
                        </div>

                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  {/* COLUMNS 2 */}
                  <div className="blog-post blog-lg date-style-3 block-shadow">
             
                    <div className="sx-post-info rtrtrtqw1 bg-white servdert-one1">

                      <div className="">
                        <div className=" bg-white ">
                          <iframe width="100%" height="270px" src="https://www.youtube.com/embed/ooTdN7cH-Wc" title="Infiwindow(India) - Real People Real Review" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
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
}

export default Blog2;
