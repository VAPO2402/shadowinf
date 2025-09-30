import React from "react";
import MoreInform from './../MoreInform';
import { NavLink } from "react-router-dom";

var bgimg1 = require("./../../../images/banner/web-development-banner.jpg");
var bgimg2 = require("./../../../images/background/cross-line2.png");

class ClientsLogo1 extends React.Component {
  render() {
    return (
      <>
        <div
          className="section-full  mobile-page-padding dfbb7680978 p-t80 p-b10 bg-repeat ertyuioiu1"
          style={{ backgroundImage: "url(" + bgimg1 + ")" }}
        >
          <div className="container ">
            {/* TITLE START */}
            <div className="row">
              <div className="col-md-6">
                <div className="section-head mnbv123">
                  <div className="sx-separator-outer ">
                    <div className="bg-repeat-x color-change ewgr8900">
                      <h3 className="ert678">Engagement Models</h3>
                      <p>
                        Empowering Your Vision: Innovative IT Engagement Models
                        Tailored for Success in the Digital Era.
                      </p>
                    </div>
                  </div>
                  <MoreInform/>
                </div>
              </div>
              <div className="offset-md-1 col-md-5">
                <div className="mnbv1231">
                  <img
                    src={require("./../../../images/flaticon/model.png")}
                    alt=""
                  />
                </div>
              </div>
            </div>
            {/* TITLE END */}
          </div>
        </div>
      </>
    );
  }
}

export default ClientsLogo1;
