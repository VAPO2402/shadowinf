import React from "react";
import { NavLink } from "react-router-dom";
import ReactPlayer from "react-player";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";

const testimonials = [
  {
    image: require("./../../../images/Women'sDay/Women's Day Kavita.jpg"),
  },
  {
    image: require("./../../../images/Women'sDay/Women's Day Sanskriti.jpg"),
  },
  {
    image: require("./../../../images/Women'sDay/Women's Day  Nidhi.jpg"),
  },
  {
    image: require("./../../../images/Women'sDay/Women's Day Chhaya.jpg"),
  },
  {
    image: require("./../../../images/Women'sDay/Women's Day Anjali.jpg"),
  },
  {
    image: require("./../../../images/Women'sDay/Women's Day Suchi.jpg"),
  },
  {
    image: require("./../../../images/Women'sDay/Women's Day Priya.jpg"),
  },
  {
    image: require("./../../../images/Women'sDay/Women's Day Antara.jpg"),
  },
];

class PopupHome extends React.Component {
  render() {
    const options = {
      loop: true,
            autoplay: true,
            margin: 30,
            autoplayTimeout: 4000,
            nav: false,
            dots: false,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
      responsive: {
        400: {
          items: 1,
        },

      },
    };

    return (
      <>  
        <div className="bts-popup" role="alert">
        {/*<img className="vkovc-909 popupimaes" src={require("./../../../images/confetti (1).png")} alt="about_shadow" />
        <img className="vkovc-9091 popupimaes" src={require("./../../../images/confetti.png")} alt="about_shadow" />
        <img className="vkovc-9092 popupimaes" src={require("./../../../images/confetti.png")} alt="about_shadow" />
        <img className="vkovc-9093 popupimaes" src={require("./../../../images/confetti (1).png")} alt="about_shadow" />
        <img className="vkovc-9094 popupimaes" src={require("./../../../images/celebration-flag.png")} alt="about_shadow" />*/}
         <div className="bts-popup-container">
           
             <div className="container vndccc54">
             
               <OwlCarousel
                className="owl-carousel testimonial-home-two owl-btn-vertical-center"
                {...options}
              >
                {testimonials.map((item, index) => (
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
                 <a href="#0" className="bts-popup-close img-replace">Close</a>
             </div>
        </div>
      </>
    );
  }
}

export default PopupHome;
