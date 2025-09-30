import React from "react";

const challenges = [
  {
    number: <div class="number fontColor1">1</div>,
    heading: "Blending Academic Rigor with Creative Freedom",
    description:
      "Our curriculum balances essential subjects with art, play, and inquiry-based learning, encouraging both critical thinking and imagination. This approach ensures that children achieve academic milestones while developing creativity, confidence, and problem-solving skills in a nurturing and engaging environment.",
  },
  {
    number: <div class="number fontColor2">2</div>,
    heading: "Crafting Content That Connects and Converts",
    description:
      "Creating insightful, well-crafted content that aligns with SEO principles, capturing user interest while adhering to optimization standards. This content effectively communicates the company’s offerings and values, aiming to boost online visibility, increase user engagement, and improve rankings on search engines.",
  },
  {
    number: <div class="number fontColor3">3</div>,
    heading: "Boosting Local Visibility for Parent Outreach",
    description:
      "Improving local visibility by fine-tuning Google Business Profiles and targeting geo-specific keywords to reach nearby audiences. This approach helps draw local customers, ensures consistent business information across directories, and strengthens presence in location-based search results.",
  },
  {
    number: <div class="number fontColor4">4</div>,
    heading: "Building Authority Through Smart Linking Strategies",
    description:
      "Building a network of credible connections by acquiring relevant, high-quality links that enhance website visibility, boost online presence, and increase trust with search engines. This strategy also helps in improving domain authority, driving organic traffic, establishing brand credibility.",
  },
];

class Challenges extends React.Component {
  render() {
    return (
      <>
        <div className="section-full mobile-page-padding ptb_40 bg-repeat">
          <div className="container">
            <div className="row">
              <div className="col-md-12 sx-separator-outer separator-center">
                <div className="case-banner mb__30">
                  <h2 class="ert678">The Challenges & The Solutions</h2>
                </div>
              </div>
              <div className="col-md-12 sx-separator-outer separator-center"></div>
            </div>
          </div>
          <div className="container">
            <div className="row">
              <div className="col-md-12">
                <ul class="infoGraphic">
                  {challenges.map((item, index) => (
                    <li>
                      <div class="numberWrap">
                        {item.number}
                        <div class="coverWrap">
                          <div class="numberCover"></div>
                        </div>
                      </div>
                      <div class="content">
                        <h3>{item.heading}</h3>
                        <p>{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default Challenges;
