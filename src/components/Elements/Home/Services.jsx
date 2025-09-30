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
            <div className="">
              <div className="sx-separator-outer text-center">
                <div className="color-change bg-moving bg-repeat-x">
                  <h2 className="wfgrbwe ert678 mb-3">Our Services</h2>
                  <p>We provide innovative IT solutions to help businesses grow<br/>secure data, and maximize their online presence.</p>
                </div>
              </div>
            </div>
            {/* TITLE END */}
            {/* IMAGE CAROUSEL START */}
            <div className="section-content">
              <div className="row">
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/11.png")} alt=""/>
                        <h4 className="post-title">Website Design & Development</h4>
                        </div>
                        <NavLink to={"/web-applications"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/professional_analytical_seo_optimization_business_target.png")} alt=""/>
                        <h4 className="post-title">Search Engine Optimization</h4>
                        </div>
                        <NavLink to={"/search-engine-optimization"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/programming-language-web-developers.png")} alt=""/>
                        <h4 className="post-title">Website Development</h4>
                        </div>
                        <NavLink to={"/website-development"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/5.png")} alt=""/>
                        <h4 className="post-title">Digital Marketing</h4>
                        </div>
                        <NavLink to={"/social-media-optimization"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/vector-isometric-concept.png")} alt=""/>
                        <h4 className="post-title">eCommerce Development</h4>
                        </div>
                        <NavLink to={"/e-Commerce-website-development"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/12.png")} alt=""/>
                        <h4 className="post-title">Pay Per Click (PPC)</h4>
                        </div>
                        <NavLink to={"/pay-per-click"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/15.png")} alt=""/>
                        <h4 className="post-title">Website Maintenance</h4>
                        </div>
                        <NavLink to={"/website-maintenance-services"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/9.png")} alt=""/>
                        <h4 className="post-title">Informatica</h4>
                        </div>
                        <NavLink to={"/informatica"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/8.png")} alt=""/>
                        <h4 className="post-title">Managed Cloud Services</h4>
                        </div>
                        <NavLink to={"/managed-cloud-services"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="blog-post blog-lg date-style-3 block-shadow ">
                    <div className="sx-post-info bg-white servdert-one1">
                      <div className="WhyChooseShadow">
                        <div className="fladka">
                        <img src={require("./../../../images/locationpagesimages/cloud_server_digital_transformation_security.png")} alt=""/>
                        <h4 className="post-title">Cyber Security Consulting</h4>
                        </div>
                        <NavLink to={"/cyber-security-consulting"} rel="bookmark" className="">{" "}<svg xmlns="http://www.w3.org/2000/svg" width="40"
                         height="40" viewBox="0 0 32 32">
                         <path fill="currentColor" d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"/>
                         </svg>
                         </NavLink>
                      </div>
                    </div>
                  </div>
                </div>
                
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
}

export default Blog2;
