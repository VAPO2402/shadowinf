import React from 'react';
import { NavLink } from 'react-router-dom';

class Slider3 extends React.Component {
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

        loadScript('./assets/js/rev-script-3.js');

    };
    render() {
        return (
            <>
                <div id="rev_slider_three_wrapper" className="rev_slider_wrapper fullscreen-container" data-alias="mask-showcase" data-source="gallery" style={{ background: '#aaaaaa', padding: 0 }}>
                        {/* START REVOLUTION SLIDER 5.4.1 fullscreen mode */}
                        <div id="rev_slider_three" className="rev_slider fullscreenbanner" style={{ display: 'none' }} data-version="5.4.1">
                            <ul className="">

                                {/* SLIDE 2 */}
                                <li data-index="rs-72" data-transition="fade" data-slotamount="default" 
                                data-hideafterloop={0} data-hideslideonmobile="off" data-easein="default" 
                                data-easeout="default" data-masterspeed={300} 
                                data-thumb={require('./../../../images/main-slider/slider3/14803753_Vector_2677-1-scaled.jpg')} 
                                data-rotate={0} data-saveperformance="off" data-title data-param1={1} 
                                data-param2 data-param3 data-param4 data-param5 data-param6 data-param7 data-param8 data-param9 data-param10 data-description>
                                    {/* MAIN IMAGE */}
                                    <img src={require('./../../../images/main-slider/slider5/new-slider-bg.webp')} alt="" data-bgcolor="#f8f8f8" style={{}} data-bgposition="center center" data-bgfit="cover" data-bgrepeat="no-repeat" data-bgparallax="off" className="rev-slidebg" data-no-retina />
                                    {/* LAYER 1  right image overlay dark*/}
                                    <div className="ertyuioiu tp-caption tp-shape tp-shapewrapper  rs-parallaxlevel-tobggroup" id="slide-72-layer-1" data-x="['right','right','right','center']" data-hoffset="['0','0','0','0']" data-y="['middle','middle','middle','middle']" data-voffset="['0','0','0','0']" data-fontweight="['100','100','400','400']" data-width="['full','full','full','full']" data-height="['full','full','full','full']" data-whitespace="nowrap" data-type="shape" data-basealign="slide" data-responsive_offset="off" data-responsive="off" data-frames="[{&quot;from&quot;:&quot;opacity:0;&quot;,&quot;speed&quot;:1500,&quot;to&quot;:&quot;o:1;&quot;,&quot;delay&quot;:150,&quot;ease&quot;:&quot;Power2.easeInOut&quot;},{&quot;delay&quot;:&quot;wait&quot;,&quot;speed&quot;:1500,&quot;to&quot;:&quot;opacity:0;&quot;,&quot;ease&quot;:&quot;Power2.easeInOut&quot;}]" data-textalign="['left','left','left','left']" data-paddingtop="[0,0,0,0]" data-paddingright="[0,0,0,0]" data-paddingbottom="[0,0,0,0]" data-paddingleft="[0,0,0,0]" style={{ zIndex: 6, backgroundColor: 'rgba(0,0,0,0.1)' }}>
                                    </div>
                                    <div className="ertyuioiu-1"></div>
                                    <div className="container">
                                    <div className="row">
                                        {/* Head Office */}

                                        <div className="col-md-6">
                                            <div className="section-one rrtyui">
                                                <div className="banner-content">
                                                    <h1>Hire #1 Website Developer</h1>

                                                    <h5>Avail your chance of building your business Website from the industry experts.</h5>
                                                    <img src={require("./../../../images/background/Google-1-1.png")} className="iuytre" alt="" />

                                                    <img src={require("./../../../images/background/Amazon-1-1.png")} className="iuytre" alt="" />

                                                    <img src={require("./../../../images/background/38ccd21e-2bce-4422-828d-3eeeb171027c.png")} className="iuytre" alt="" />
                                                    <div className="buttonfgerb">
                                                        <div className="sx-post-readmore pull-left yttrh SMN_effect-27">
                                                            <NavLink to={"#"} title="READ MORE" rel="bookmark" className="ecfrto-kjgw">
                                                                 Find out more
                                                            </NavLink>
                                                        </div>

                                                       
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                       {/* <div className="col-md-6">
                                            <div className="section-one ertqwqw">
                                                <img src={require("./../../../images/background/isometric-businessmen-make-a-digital-marketing-vector-24933202-removebg-preview.png")} className="" alt="" />
                                            </div>
                                        </div>*/}
                                    </div>
                                </div>
                                    {/* LAYER 3  Thin text title*/}
                                    </li>
                                
                            </ul>
                            <div className="tp-bannertimer" style={{ height: 10, background: 'rgba(0, 0, 0, 0.15)' }} />
                        </div>
                    </div>
            </>
        );
    }
};

export default Slider3;