import React from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import videoBg from "./../../../images/santosh_academia/santosh.webm";

const testimonials2 = [
  {
    videoURL: "https://www.youtube.com/embed/ERaS2i1KU-U?si=-pQsFMj4nOfBg7Qs",
  },
  {
    videoURL: "https://www.youtube.com/embed/8Ld0UbBMY_8?si=uXDlri0cE_NgBtYV",
  },
  {
    videoURL: "https://www.youtube.com/embed/L4U6JrXcIiM?si=pOWVOfVxFfrhd0E3",
  },
  {
    videoURL: "https://www.youtube.com/embed/w8UlYBmw3io?si=y3Kd9b23EWyEhngB",
  },
  {
    videoURL: "https://www.youtube.com/embed/WEDppj4Msy4?si=WB7IwqXzPGe-KAdu",
  },
  {
    videoURL: "https://www.youtube.com/embed/_M77TrRyDwM?si=3nLv5I9R4ObF1yxy",
  },
  {
    videoURL: "https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fshadowinfosystemlimited%2Fvideos%2F179731614972916%2F&show_text=false&width=560&t=0",
  },
  {
    image: require("./../../../images/award/award4-1.png"),
  },
  {
    image: require("./../../../images/award/award1-1.png"),
  },
  {
    image: require("./../../../images/award/award2-2.png"),
  },
  {
    image: require("./../../../images/award/award3-2.png"),
  },
  {
    image: require("./../../../images/award/award5-5.webp"),
  },

  {
    image: require("./../../../images/myachieve/2.webp"),
  },







  {
    image: require("./../../../images/myachieve/10.webp"),
  },




  
  {
    image: require("./../../../images/myachieve/imr2.webp"),
  },





  {
    image: require("./../../../images/myachieve/imr5.webp"),
  },



  {
    image: require("./../../../images/myachieve/cnj2.webp"),
  },
  {
    image: require("./../../../images/myachieve/cnj3.webp"),
  },





  {
    image: require("./../../../images/myachieve/dipm1.webp"),
  },
  {
    image: require("./../../../images/myachieve/dipm2.webp"),
  },
  {
    image: require("./../../../images/myachieve/dipm3.webp"),
  },

  {
    image: require("./../../../images/myachieve/dipm5.webp"),
  },
 
  
 

  {
    image: require("./../../../images/gctc4/2.webp"),
  },
  {
    image: require("./../../../images/gctc4/4.webp"),
  },
  

  {
    image: require("./../../../images/brics_jumm/10.jpg"),
  },
  {
    image: require("./../../../images/brics_jumm/11.jpg"),
  },
  {
    image: require("./../../../images/brics_jumm/12.jpg"),
  },
  {
    image: require("./../../../images/brics_jumm/13.jpg"),
  },
  {
    image: require("./../../../images/brics_jumm/14.jpg"),
  },
  {
    image: require("./../../../images/brics_jumm/15.jpg"),
  },
  
  {
    image: require("./../../../images/brics_b/6.jpg"),
  },
  {
    image: require("./../../../images/brics_b/7.jpeg"),
  },
  {
    image: require("./../../../images/brics_b/8.jpeg"),
  },
  {
    image: require("./../../../images/brics_b/9.jpg"),
  },
  {
    image: require("./../../../images/brics_b/10.jpg"),
  },

];




var bgimg1 = require("./../../../images/background/bg6.jpg");
var bgimg2 = require("./../../../images/background/cross-line2.png");

class NewAchi extends React.Component {
  render() {
    const videoOptions = {
      loop: true,
      autoplay: false,
      margin: 30,
      autoplayTimeout: 6000,
      nav: true,
      dots: false, // ❌ No dots
      navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
      responsive: {
        400: {
                    items: 1,
                },
                540: {
                    items: 1,
                },
                768: {
                    items: 2,
                },
                991: {
                    items: 4,
                },
                1350: {
                    items: 4,
                  },
      },
    };

    const imageOptions = {
      ...videoOptions,
    };

    return (
      <>


        <section className="mobile-page-padding h2tage ptb_40 bg-repeat bacg-ser">
          <div className="text-center">
            <h2 className="ert678">Achievements & Awards</h2>
            <span>Our journey turns goals into remarkable achievements & awards</span>
          </div>
          <div className="container">
            <div className="row align-items-start g-4 mb__30">
              {/* Video Section */}
              <div className="col-xl-12 col-lg-12 col-md-12">
                <OwlCarousel
                  className="owl-carousel testimonial-home-two owl-btn-vertical-center"
                  {...videoOptions}
                >
                  {testimonials2
                    .filter((item) => item.videoURL)
                    .map((item, index) => (
                      <div className="item" key={index}>
                    <div className="hover-animation-1 bg-gray">
                      <div className="testimonial-detail clearfix">
                        <div className="scale-in-center dfgh34235">
                          <iframe
                        className="video-frame"
                        title="Making your vision"
                        width="100%"
                        
                        src={item.videoURL}
                      />
                        </div>
                      </div>
                    </div>
                  </div>
                    ))}
                </OwlCarousel>
              </div>

              {/* Image Section */}
              <div className="col-xl-12 col-lg-12 col-md-12">
                <OwlCarousel
                  className="owl-carousel testimonial-home-two owl-btn-vertical-center"
                  {...imageOptions}
                >
                  {testimonials2
                    .filter((item) => item.image)
                    .map((item, index) => (
                       <div className="item" key={index}>
                                        <div className="hover-animation-1 bg-gray">
                                            <div className="testimonial-detail clearfix">
                                                <div className="scale-in-center dfgh34235">
                                                    <img src={item.image} alt="" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                    ))}
                </OwlCarousel>
              </div>
            </div>
          </div>
          <button class="darksoul-hover-fill-button2 darksoul-hover-fill-button2" aria-label="View More" type="button">
            <div class="color-fill-2 new_one_animation5"></div>
            <a
              href="achievements"
              target="_blank"
              className=""
            >
              <span>
                View More{" "}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 32 32"
                >
                  <path
                    fill="currentColor"
                    d="M16 3C8.832 3 3 8.832 3 16s5.832 13 13 13s13-5.832 13-13S23.168 3 16 3zm0 2c6.087 0 11 4.913 11 11s-4.913 11-11 11S5 22.087 5 16S9.913 5 16 5zm.72 4.594L15.28 11l4 4H9v2h10.28l-4 4l1.44 1.406l5.686-5.687l.72-.72l-.72-.72l-5.687-5.686z"
                  />
                </svg>
              </span>
            </a>
          </button>
        </section>
      </>
    );
  }
}

export default NewAchi;
