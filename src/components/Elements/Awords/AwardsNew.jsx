import React from "react";

const AwardsList = [
  {
    image: require("./../../../images/award/award4-1.png"),
    position: "Excellence in IT Services Award 2018-19",
    review:
      "Excellence in IT Services Award 2018-19 National Security Series Dialogue India War Against Terror - What After Balakote? Winning moment for Team Shadow awarded for Excellence in IT Services Award 2018-19 by Air Chief Marshal AY Tipnis, PVSM, AVSM, VM (Retd), Former Chief of Air Staff, Maj Gen (Dr) GD Bakshi, SM, VSM (Retd), Air Marshal Ramesh Rai, VM (Retd), Air Marshal Anil Chopra, PVSM, AVSM, VM, VSM (Retd), and Maj Gen Ravi Arora (Retd), Chief Editor of the Indian Military Review. Work to make the Nation Proud! Nation First Jai Hind!",
  },
  {
    image: require("./../../../images/award/award1-1.png"),
    position: "Ongoing Commitment and Dedicated Services Award at FICCI",
    review:
      "Such a delighted moment at Federation House (FICCI) humbly accepted this Award with the greatest Appreciation for ONGOING COMMITMENT AND DEDICATED SERVICES AWARD by Lt. Gen Vinod Bhatia, PVSM, AVSM, SM (Retd), Director CENJOWS to Mr. Kumar Rajesh, CEO Shadow infosystem (P) Limited. We Team Shadow, Thanking you Lt. Gen Vinod Bhatia and also a big thanks to Smt. Nirmala Sitharaman, Minister of Defence India and Rashesh Shah, President FICCI to presented here for making the Massive Seminar. Recognition of the High Standard",
  },
  {
    image: require("./../../../images/award/award2-2.png"),
    position:
      "Recognition of the High Standard of Service Appreciation Award to Indian Military Review",
    review:
      "Congratulations on your success Mr. Kumar Rajesh (CEO) Shadow infosystem (P) Limited for achieved recognition of the high standard of service rendered to Indian Military Review(IMR)​ ​Appreciation ​Award on celebrations 8 years. A massive evening with General VK Singh (Retd), PVSM, AVSM, YSM, ADC, MP, Former Chief of Army Staff, Minister of State of External Affairs and Minister of state (independent charge), CEO and Maj Gen (Dr) GD Bakshi, SM, VSM (Retd), Indian Military Review You have made us all proud. Keep up the good work! Your dedication, enthusiasm and insight are really inspiring. ​We wish you many years of great achievements! No matter how big a crowd may be, a person like you always stands out! There's no one who has worked as hard as you have in the last years. Congrats!",
  },
  {
    image: require("./../../../images/award/award3-2.png"),
    position: "Appreciation Award by Indian Military Review",
    review:
      "Congratulations on your success Mr. Kumar Rajesh (CEO) Shadow infosystem (P) Limited for achieved recognition of the high standard of service rendered to Indian Military Review(IMR)​ ​Appreciation ​Award on celebrations 8 years. A massive evening with Maj Gen RK Arora (Retd) Indian Military Review We wish you many years of great achievements! No matter how big a crowd may be, a person like you always stands out! There's no one who has worked as hard as you have in the last years. Congrats!",
  },
];

function AwardsNew() {
  return (
    <>
      <section className="mobile-page-padding  bg-repeat p-t80 p-b80">
        <div className="container">
          <div className="row">
            {AwardsList.map((item, index) => (
              <div className="col-md-6 mb-5" key={index}>
                <div className="card card--always-open">
                  <img
                    src={item.image}
                    alt={item.position}
                    className="card__image"
                  />
                  <div className="card__overlay">
                    <div className="card__header">
                      <svg className="card__arc" xmlns="http://www.w3.org/2000/svg">
                        <path />
                      </svg>
                      <div className="card__header-text">
                        <h3 className="card__title">{item.position}</h3>
                      </div>
                    </div>
                    <p className="card__description">{item.review}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AwardsNew;
