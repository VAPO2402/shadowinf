import React from "react";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import videoBg from "./../../../images/santosh_academia/santosh.webm";

const testimonials2 = [
    {
        image: require("./../../../images/csr/national_unity_day_celebration.webp"),
        membername: " National Unity Day Celebration",
        URL: "https://www.facebook.com/media/set/?set=a.497209299093945&type=3",
    },
    {
        image: require("./../../../images/csr/csr_img_3.webp"),
        membername:
            " शिक्षा आपके जीवन के सारे दुखों को खत्म करने का सामर्थ्य होता हैं",
        URL: "https://www.facebook.com/media/set/?set=a.2735068943245902&type=3",
    },
    {
        image: require("./../../../images/csr/csr_img_4.webp"),
        membername: " आओ बनाये सबकी दीपावली खास...!",
        URL: "https://www.facebook.com/media/set/?set=a.2458001390952660&type=3",
    },
    {
        image: require("./../../../images/csr/csr_img_5.webp"),
        membername: ' स्वस्थ बस्ती, स्वस्थ शहर" विशेष स्वास्थ्य जाँच शिविर',
        URL: "https://www.facebook.com/media/set/?set=a.2249232778496190&type=3",
    },
    {
        image: require("./../../../images/csr/csr_img_6.webp"),
        membername: " Free Eyes Test Camp",
        URL: "https://www.facebook.com/media/set/?set=a.1868090559943749&type=3",
    },
    {
        image: require("./../../../images/csr/csr6.webp"),
        membername:
            " Free Eyes Test N Free Specs Distribution For Students N Teachers",
        URL: "https://www.facebook.com/media/set/?set=a.1829073787178760&type=3",
    },
    {
        image: require("./../../../images/csr/csr3.webp"),
        membername: "  Children's Health And Initiative For Learning Development",
        URL: "https://www.facebook.com/media/set/?set=a.1813365318749607&type=3",
    },
    {
        image: require("./../../../images/csr/csr4.webp"),
        membername:
            " World Environment Day Trees Planting With Tehsil Bar Association",
        URL: "https://www.facebook.com/media/set/?set=a.1690991430986997&type=3",
    },
    {
        image: require("./../../../images/csr/csr8.webp"),
        membername: " Empowering Girls Education",
        URL: "https://www.facebook.com/media/set/?set=a.1662202183865922&type=3",
    },
    {
        image: require("./../../../images/csr/csr12.webp"),
        membername:
            " ABHYUDAY-18 At Ashoka Institute Varanasi, Shadow As Sponsor And Digital Partner",
        URL: "https://www.facebook.com/media/set/?set=a.1604089813010493&type=3",
    },
    {
        image: require("./../../../images/csr/csr1.webp"),
        membername: " Children Health Initiative Learning And Development",
        URL: "https://www.facebook.com/media/set/?set=a.1813365318749607&type=3",
    },
    {
        image: require("./../../../images/csr/csr7.webp"),
        membername: " Diwali Sweet Distribution",
        URL: "https://www.facebook.com/media/set/?set=a.1592437447509063&type=3",
    },
    {
        image: require("./../../../images/csr/csr11.webp"),
        membername: " SADRAG Adobe NGO",
        URL: "https://www.facebook.com/media/set/?set=a.1592448180841323&type=3",
    },
    {
        image: require("./../../../images/csr/csr2.webp"),
        membername: " Educational Things Distribution",
        URL: "",
    },
];



var bgimg1 = require("./../../../images/background/bg6.jpg");
var bgimg2 = require("./../../../images/background/cross-line2.png");

class NewAchi extends React.Component {
    render() {
        const options = {
            loop: true,
            autoplay: false,
            margin: 30,
            autoplayTimeout: 6000,
            nav: true,
            dots: true,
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
        return (
            <>
                <section className="mobile-page-padding h2tage ptb_40 bg-repeat bacg-ser">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-xl-12 col-lg-12 col-md-12">
                                <div className="section-head ggggg">
                                    <div className="sx-separator-outer separator-center">
                                        <div className="">
                                            <h2 className="ert678">CSR (Corporate Social Responsibility)</h2>
                                     <p>We believe success is not just measured by profits, but by the positive change we create in the lives of people and the planet</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <OwlCarousel
                                className="owl-carousel testimonial-home-two owl-btn-vertical-center"
                                {...options}
                            >
                                {testimonials2.map((item, index) => (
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
                </section>

            </>
        );
    }
}

export default NewAchi;
