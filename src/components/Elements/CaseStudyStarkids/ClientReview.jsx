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
                        “Shadow Infosystem has been a game-changer for our digital growth. From SEO to Google and Meta ads, their team delivered a full-funnel strategy that brought real, measurable results. Our website now ranks for key local keywords, and we’ve seen a noticeable increase in inquiries and admissions. Their ad campaigns are well-targeted, cost-efficient, and optimized for conversions. The communication is seamless, and their expertise in the education space is evident. Truly a reliable partner for digital success.”
                      </p>
                      <h6>Swapnil Srivastava</h6>
                      <p className="mb__0">Star Kids Childcare</p>
                    </div>
                  </div>
                  <div className="col-xl-3 col-lg-3 col-md-6">
                    <div className=" bg-white ">
                      <img
                        src={require("./../../../images/starkids/owner.webp")}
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
