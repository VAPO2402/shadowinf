import React from "react";
import TypeDesign from "./../TypeDesign";
var bgimg1 = require("../../../images/flaticon/img-bg.jpg");
function PPCCall() {
  return (
    <>
      <section
        class="img-bg mb-5 "
        style={{ backgroundImage: "url(" + bgimg1 + ")" }}
      >
        <div class="container">
          <div className="row">
            <div className="col-md-9">
              <div class="caption asdfghj-jhgfds cnsajvjv-js_jdsc">
                <div class="digihead">
                  <div className="alcnsja text-white">
                    Let Our PPC Experts Drive Your Success!
                  </div>
                  <p className="text-white">
                    Falling short on leads? Let us drive your success with
                    strategic PPC campaigns. Boost profitability now!
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-3">
              <TypeDesign className="vndjn-popup" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default PPCCall;
