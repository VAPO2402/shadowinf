import React from "react";

const challenges = [
  {
    number: <div class="number fontColor1">1</div>,
    heading: "Improving Website's Technical SEO",
    description:
      "Improving the website's technical aspects centers on optimizing its structure, ensuring it's easily accessible for search engines to crawl and index efficiently, ultimately leading to better visibility, higher rankings in search results, and enhanced overall user experience.  ",
  },
  {
    number: <div class="number fontColor2">2</div>,
    heading: "Producing valuable, search engine optimized content",
    description:
      "Producing informative, high-quality content that is optimized for SEO, engaging users while following best SEO practices. The content provides valuable insights about the company and its products, aiming to enhance visibility, user interaction, and search engine rankings.",
  },
  {
    number: <div class="number fontColor3">3</div>,
    heading: "Local SEO and Google My Business Optimization",
    description:
      "Enhancing local search rankings by optimizing Google My Business profiles and focusing on location-based keywords to improve local visibility, attract nearby customers, build community engagement, and ensure accurate business details across all major online directories and platforms.",
  },
  {
    number: <div class="number fontColor4">4</div>,
    heading: "Building a Strong Backlink Profile",
    description:
      "Establishing a network of authoritative connections by earning relevant and high-quality links that help improve website visibility, strengthen online presence, boost domain authority, and increase trustworthiness in the eyes of search engines and potential customers alike.",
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
