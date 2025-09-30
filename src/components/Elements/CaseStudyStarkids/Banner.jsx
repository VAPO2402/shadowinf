import React from "react";

class ClientsLogo1 extends React.Component {
  render() {
    return (
      <>
        <div className="section-full  mobile-page-padding p-t80 p-b10 bg-repeat">
          <div className="container">
            <div className="row">
              <div className="col-md-12 sx-separator-outer separator-center">
                <div className="case-banner">
                  <h1 className="mb__30">Starkids</h1>
                </div>
              </div>
              <div className="col-lg-4 col-md-12 sx-separator-outer separator-center">
                <div className="case-logo custom__case_study_website_logo small__logo">
                  <img
                    src={require("./../../../images/starkids/logo.webp")}
                    className=""
                    alt="Shadow Case Study Logo"
                  />
                </div>
                <div className="mxnv046">
                  <h5 className="dfghj876543">Starkids</h5>
                  <ul className="scnv-case">
                    <li>
                      <b>Location : </b>
                      Plot No. GT-03, Opp. Supertech Capetown, Sector - 117, Noida
                    </li>
                    <li>
                      <b>Speciality:</b> Education
                    </li>
                    <li>
                      <b>Website:</b>{" "}
                      <a
                        href="https://starkidschildcare.com/"
                        class="text-white"
                        target="_blank"
                      >
                        https://starkidschildcare.com/
                      </a>
                    </li>
                  </ul>
                  <div className="full-social-bg">
                    <h6 className="m-t0">Follow US: </h6>
                    <ul className="ertyupoi">
                      <li>
                        <a
                          href="https://www.facebook.com/starkidsschildcare/"
                          className="facebook"
                          target="_blank"
                        >
                          <i className="fa fa-facebook" />
                        </a>
                      </li>

                      <li>
                        <a
                          href="https://www.instagram.com/starkidschildcare/"
                          className="instagram"
                          target="_blank"
                        >
                          <i className="fa fa-instagram" />
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.youtube.com/@Starkids_Tube"
                          className="tumblr"
                          target="_blank"
                        >
                          <i className="fa fa-youtube" />
                        </a>
                      </li>
                      
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-8 col-md-12 sx-separator-outer">
                <div className="case-web-banner">
                  <img
                    src={require("./../../../images/starkids/mobile_banner.webp")}
                    className="phone-banner"
                    alt="Shadow"
                  />
                  <img
                    src={require("./../../../images/starkids/desktop_banner.webp")}
                    className="web-banner"
                    alt="Shadow"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="container">
            <div className="section-content">
              <div className="qpqq">
                <div className="row">
                  <div className="col-xl-12 col-lg-12 col-md-12">
                    <div className="bg-white">
                      <h2 class="ert678">Introduction</h2>
                      <p className="mb__0">
                      At Starkidss, we believe every child deserves a happy place to grow. Our preschool & daycare in Noida is a warm, joyful home where kids learn, play, and feel loved. We mix top-notch education with lots of care to help children feel confident and curious. Parents trust us because we put their kids first, creating a safe space filled with laughter and discovery. Our friendly teachers, cozy classrooms, and fun activities make us one of the best Playschools in Noida. Join us, and let your child start a journey full of smiles, new friends, and exciting lessons.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default ClientsLogo1;
