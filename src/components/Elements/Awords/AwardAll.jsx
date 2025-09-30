import React from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import { NavLink } from "react-router-dom";

const testimonials = [
    {
        image: require("./../../../images/award/award4-1.png"),
        position: "Excellence in IT Services Award 2018-19",
        review:"Excellence in IT Services Award 2018-19 National Security Series Dialogue India War Against Terror - What After Balakote? Winning moment for Team Shadow awarded for Excellence in IT Services Award 2018-19 by Air Chief Marshal AY Tipnis, PVSM, AVSM, VM (Retd), Former Chief of Air Staff, Maj Gen (Dr) GD Bakshi, SM, VSM (Retd), Air Marshal Ramesh Rai, VM (Retd), Air Marshal Anil Chopra, PVSM, AVSM, VM, VSM (Retd), and Maj Gen Ravi Arora (Retd), Chief Editor of the Indian Military Review. Work to make the Nation Proud! Nation First Jai Hind!",
    },
    {
        image: require("./../../../images/award/award1-1.png"),
        position: "Ongoing Commitment and Dedicated Services Award at FICCI",
        review:"Such a delighted moment at Federation House (FICCI) humbly accepted this Award with the greatest Appreciation for ONGOING COMMITMENT AND DEDICATED SERVICES AWARD by Lt. Gen Vinod Bhatia, PVSM, AVSM, SM (Retd), Director CENJOWS to Mr. Kumar Rajesh, CEO Shadow infosystem (P) Limited. We Team Shadow, Thanking you Lt. Gen Vinod Bhatia and also a big thanks to Smt. Nirmala Sitharaman, Minister of Defence India and Rashesh Shah, President FICCI to presented here for making the Massive Seminar. Recognition of the High Standard o",
    },
    {
        image: require("./../../../images/award/award2-2.png"),
        position: "Recognition of the High Standard of Service Appreciation Award to Indian Military Review",
        review:"Congratulations on your success Mr. Kumar Rajesh (CEO) Shadow infosystem (P) Limited for achieved recognition of the high standard of service rendered to Indian Military Review(IMR)​ ​Appreciation ​Award on celebrations 8 years. A massive evening with General VK Singh (Retd), PVSM, AVSM, YSM, ADC, MP, Former Chief of Army Staff, Minister of State of External Affairs and Minister of state (independent charge), CEO and Maj Gen (Dr) GD Bakshi, SM, VSM (Retd), Indian Military Review You have made us all proud. Keep up the good work! Your dedication, enthusiasm and insight are really inspiring. ​We wish you many years of great achievements! No matter how big a crowd may be, a person like you always stands out! There's no one who has worked as hard as you have in the last years. Congrats!",
    },
    {
        image: require("./../../../images/award/award3-2.png"),
        position: "Appreciation Award by Indian Military Review",
        review:"Congratulations on your success Mr. Kumar Rajesh (CEO) Shadow infosystem (P) Limited for achieved recognition of the high standard of service rendered to Indian Military Review(IMR)​ ​Appreciation ​Award on celebrations 8 years. A massive evening with Maj Gen RK Arora (Retd) Indian Military Review We wish you many years of great achievements! No matter how big a crowd may be, a person like you always stands out! There's no one who has worked as hard as you have in the last years. Congrats!",
    },
];

var bgimg1 = require("./../../../images/background/bg6.jpg");
var bgimg2 = require("./../../../images/background/cross-line2.png");

class Testimonials2 extends React.Component {
    render() {
        const options = {
            loop: true,
            autoplay: true,
            margin: 30,
            nav: true,
            dots: false,
            navText: ['<i class="fa fa-angle-left"></i>', '<i class="fa fa-angle-right"></i>'],
            responsive: {
                0: {
                    items: 1,
                },
            },
        };
        return (
            <>
                <div className="section-full mobile-page-padding  bg-repeat p-t80 p-b80">
                
                    <div className="section-content">
                        <div className="container">
                            {/* TESTIMONIAL START */}

                            
                                {testimonials.map((item, index) => (
                                    <div className="item" key={index}>
                                        <div className="testimonial-1 dfghjhgfe7654 hover-animation-1 bg-gray">
                                            <div className="row">
                                                <div className="col-md-4 p-0">
                                                    <div className="testimonial-detail clearfix">
                                                        <div className="scale-in-center">
                                                            <img src={item.image} alt="" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-8">
                                                    <div className="award-box">
                                                        <h1 className="adards-tesxt">{item.position}</h1>

                                                    <div className="testimonial-text">
                                                        <p className="tesxt-p">{item.review}</p>
                                                    </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            
                        </div>
                    </div>
                </div>
            </>
        );
    }
}

export default Testimonials2;
