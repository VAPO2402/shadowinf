import React from "react";

class ClientsReview extends React.Component {
  render() {
    return (
      <>
        <div className="section-full mobile-page-paddings ptb_40 pt__0 bg-repeat">
          <div className="container">
            <div className="section-content">
              <div className="qpqq sdfghjkl-case">
                <div className="row align-items-center">
                  <div className="col-xl-9 col-lg-9 col-md-6">
                    <div className="bg-white mb__0">
                      <div className="case-banner">
                        <h2 class="ert678 mb__15">Client's Review</h2>
                      </div>
                      <p>
                        “We’ve had a fantastic experience working with Shadow Infosystem for our digital marketing needs. Their team brought a deep understanding of SEO, content marketing, and paid campaigns—helping us significantly improve our online visibility and drive qualified traffic to our website. What we appreciate most is their strategic approach and responsiveness. From keyword research to performance analytics, they’ve been proactive and results-driven. Thanks to their support, our brand presence is stronger than ever.”
                      </p>
                      <h6>Dr. Chandril Chugh</h6>
                      <p className="mb__0">Team Bene Esse</p>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-3 col-md-6">
                    <div className=" bg-white ">
                      <img
                        src={require("./../../../images/Beneesse/owner.webp")}
                        className="cnjf-cade"
                        alt="Shadow"
                      />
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

export default ClientsReview;
