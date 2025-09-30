import React from "react";

function PPCEnquiry() {
  return (
    <>
      <div className="SEOform">
        <form
          className="cons-contact-form2 form-transparent"
          method="post"
          action="#"
        >
          <div className="section-head">
            <div className="sx-separator-outer separator-center">
              <div className="bg-moving bg-repeat-x">
                <h4 className="">Get A Enquiry</h4>
                <p>
                  Want To Drive More Organic Traffic And Leads? Call Us Now
                  Explore the Hidden Potential Of Your Website.
                </p>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-3">
              <div className="input input-animate">
                <input
                  defaultValue=""
                  type="text"
                  name="username"
                  id="name"
                  placeholder="Enter Your Name"
                  required
                />
                <span className="spin" />
              </div>
            </div>
            <div className="col-lg-3">
              <div className="input input-animate">
                <input
                  defaultValue=""
                  type="email"
                  name="username"
                  id="email"
                  placeholder="Enter Your Email"
                  required
                />
                <span className="spin" />
              </div>
            </div>
            <div className="col-lg-4">
              <div className="input input-animate">
                <input
                  defaultValue=""
                  type="phone"
                  name="username"
                  id="phone"
                  placeholder="Enter Your Phone"
                  required
                />
                <span className="spin" />
              </div>
            </div>
            <div className="col-lg-2">
              <div class="client-logo-pic1">
                <div className="text-left">
                  <NavLink to="#" className="site-button btn-half">
                    <span>Submit</span>
                  </NavLink>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}

export default PPCEnquiry;
