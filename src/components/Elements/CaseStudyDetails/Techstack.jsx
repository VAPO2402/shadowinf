import React from "react";

const technology = [
  {
    image: require("./../../../images/solution/elementor.webp"),
  },
  {
    image: require("./../../../images/solution/php.webp"),
  },
  {
    image: require("./../../../images/solution/js.webp"),
  },
  {
    image: require("./../../../images/solution/sql.webp"),
  },
  {
    image: require("./../../../images/solution/wp.webp"),
  },
  {
    image: require("./../../../images/solution/jq.webp"),
  },
];

class Techstack extends React.Component {
  render() {
    return (
      <>
        <div className="section-full  mobile-page-padding dfbb7680978 p-b10 bg-repeat">
          <div className="container">
            <div className="row">
              <div className="col-md-12 sx-separator-outer separator-center">
                <div className="case-banner">
                  <h1 className="cmvnn-csefvs">Technology We Are Using</h1>
                </div>
              </div>
              <div className="col-md-12 sx-separator-outer separator-center"></div>
            </div>
            <div className="row pt-5">
              {technology.map((item, index) => (
                <div
                  className="col-md-2 col-sm-6 col-xs-6 text-center"
                  key={index}
                >
                  <img className="i-style" src={item.image} alt="" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }
}

export default Techstack;
