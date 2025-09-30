import React from "react";
import { NavLink } from "react-router-dom";





class Slider2 extends React.Component {
    componentDidMount() {
        function loadScript(src) {
            return new Promise(function (resolve, reject) {
                var script = document.createElement("script");
                script.src = src;
                script.addEventListener("load", function () {
                    resolve();
                });
                script.addEventListener("error", function (e) {
                    reject(e);
                });
                document.body.appendChild(script);
                document.body.removeChild(script);
            });
        }

        loadScript("./assets/js/rev-script-2.js");
    }
    constructor() {
        super();
        this.state = {
            isOpen: false,
        };
        this.openModal = this.openModal.bind(this);
    }

    openModal() {
        this.setState({ isOpen: true });
    }
    render() {
        return (
            <>
                <div id="rev_slider_one_wrapper" className="rev_slider_wrapper fullscreen-container" data-alias="mask-showcase" data-source="gallery" style={{ padding: 0 }}>
                    {/* START REVOLUTION SLIDER 5.4.1 fullscreen mode */}
                    <div id="rev_slider_one" className="rev_slider fullscreenbanner" style={{ display: "none" }} data-version="5.4.1">
                        <ul class="ertyuioiu">
                            {/* SLIDE 1 */}
                            <li
                                
                                data-rotate={0}
                                data-saveperformance="off"
                                data-title
                                data-param1={1}
                                data-param2
                                data-param3
                                data-param4
                                data-param5
                                data-param6
                                data-param7
                                data-param8
                                data-param9
                                data-param10
                                data-description
                            >
                                {/* MAIN IMAGE */}

                                <img
                                    src={require("./../../images/main-slider/slider5/new-slider-bg.webp")}
                                    alt=""
                                   
                                    style={{}}
                                    data-bgposition="center center"
                                    data-bgfit="cover"
                                    data-bgrepeat="no-repeat"
                                    data-bgparallax="off"
                                    className="rev-slidebg"
                                    data-no-retina
                                />

                                {/* LAYER 1  right image overlay dark*/}

                                <div
                                    className="tp-caption tp-shape tp-shapewrapper  rs-parallaxlevel-tobggroup"
                                    id="slide-70-layer-1"
                                    data-x="['right','right','right','center']"
                                    data-hoffset="['0','0','0','0']"
                                    data-y="['middle','middle','middle','middle']"
                                    data-voffset="['0','0','0','0']"
                                    data-fontweight="['100','100','400','400']"
                                    data-width="['full','full','full','full']"
                                    data-height="['full','full','full','full']"
                                    data-whitespace="nowrap"
                                    data-type="shape"
                                    data-basealign="slide"
                                    data-responsive_offset="off"
                                    data-responsive="off"
                                    data-frames='[

                                    {"from":"opacity:0;",
                                    "speed":1500,"to":"o:1;",
                                    "delay":150,"ease":"Power2.easeInOut"},
                                    {"delay":"wait","speed":1500,
                                    "to":"opacity:0;",
                                    "ease":"Power2.easeInOut"}
                                    ]'
                                    data-textalign="['left','left','left','left']"
                                    data-paddingtop="[0,0,0,0]"
                                    data-paddingright="[0,0,0,0]"
                                    data-paddingbottom="[0,0,0,0]"
                                    data-paddingleft="[0,0,0,0]"
                                    style={{ zIndex: 6 }}
                                ></div>

                                <div className="container">
                                    <div className="row">
                                        {/* Head Office */}

                                        <div className="col-md-6">
                                            <div className="section-one rrtyui">
                                                <div className="banner-content">
                                                    <h1>Hire #1 Website Developer</h1>

                                                    <h5>Avail your chance of building your business Website from the industry experts.</h5>
                                                    <img src={require("./../../images/background/Google-1-1.png")} className="iuytre" alt="" />

                                                    <img src={require("./../../images/background/Amazon-1-1.png")} className="iuytre" alt="" />
                                                    <div className="buttonfgerb">
                                                        <div className="sx-post-readmore pull-left yttrh">
                                                            <NavLink to={"#"} title="READ MORE" rel="bookmark" className="ecfrto-kjgw">
                                                                <i class="fa-sharp fa-solid fa fa-whatsapp" aria-hidden="true"></i> Whatsapp
                                                            </NavLink>
                                                        </div>

                                                        <div className="sx-post-readmore pull-left">
                                                            <NavLink to={"#"} title="READ MORE" rel="bookmark" className="ecfrto-kjgw">
                                                                <i class="fa-sharp fa-solid fa fa-phone" aria-hidden="true"></i> Get a Call Back
                                                            </NavLink>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                       {/* <div className="col-md-6">
                                            <div className="section-one ertqwqw">
                                                <img src={require("./../../images/background/isometric-businessmen-make-a-digital-marketing-vector-24933202-removebg-preview.png")} className="" alt="" />
                                            </div>
                                        </div>*/}
                                    </div>
                                </div>
                            </li>
                        </ul>
                        <div className="" style={{ height: 10 }} />
                    </div>
                </div>
            </>
        );
    }
}

export default Slider2;
