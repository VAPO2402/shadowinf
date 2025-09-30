import React from "react";

function IservicesOld() {
  return (
    <>
      <section>
        <div className="container pt-5">
          <div className="row">
            <div className="col-md-12">
              <ul id="cards">
                <li class="cardn" id="card-1">
                  <div class="cardn-content">
                    <div>
                      <a href="#">
                        <h3>Intelligent Data Management Cloud (IDMC)</h3>
                      </a>
                      <p>
                        Intelligent Data Management Cloud optimizes data storage, access, and
                        analysis through advanced AI algorithms. It efficiently organizes and
                        secures vast amounts of data while providing actionable insights for
                        businesses. Leveraging machine learning and automation, it streamlines data
                        workflows, enhances decision-making, and ensures regulatory compliance.
                      </p>
                    </div>
                    <figure>
                      <img
                        src={require("./../../../images/informatica/blockchain-2-gif.gif")}
                        alt="card-one"
                      />
                    </figure>
                  </div>
                </li>

                <li class="cardn" id="card-2">
                  <div class="cardn-content">
                    <div>
                      <a href="#">
                        <h3>Master Data Management (MDM)</h3>
                      </a>
                      <p>
                        Master Data Management (MDM) entails consolidating all pertinent information
                        about individuals, locations, or entities within an organization into a
                        unified master record. This comprehensive record is sourced from diverse
                        internal and external data outlets and applications. MDM ensures data
                        integrity and consistency across the enterprise, facilitating informed
                        decision-making and enhancing operational efficiency.
                      </p>
                    </div>
                    <figure>
                      <img src={require("./../../../images/informatica/AD9T.gif")} alt="card two" />
                    </figure>
                  </div>
                </li>

                <li class="cardn" id="card-3">
                  <div class="cardn-content">
                    <div>
                      <a href="#">
                        <h3>Data Governance</h3>
                      </a>
                      <p>
                        Data governance encompasses principles, guidelines, and methodologies aimed
                        at maintaining the reliability and consistency of organizational data. It
                        guarantees that data can be relied upon to support business objectives,
                        guide decision-making, and facilitate digital innovations. Effective data
                        governance establishes repeatable processes for achieving these goals,
                        fostering trust in data quality and integrity throughout the organization's
                        operations and strategic initiatives.
                      </p>
                    </div>
                    <figure>
                      <img src={require("./../../../images/informatica/s4.gif")} alt="card three" />
                    </figure>
                  </div>
                </li>

                <li class="cardn" id="card-4">
                  <div class="cardn-content">
                    <div>
                      <a href="#">
                        <h3>Data Quality</h3>
                      </a>
                      <p>
                        Data quality denotes the suitability of a dataset for processing and
                        analysis within the database, data warehouse, or analytics system. It
                        assesses the dataset's capacity to be effectively utilized for various
                        purposes beyond its original context. High-quality data ensures ease of
                        processing and analysis, enabling organizations to derive valuable insights
                        and make informed decisions.
                      </p>
                    </div>
                    <figure>
                      <img src={require("./../../../images/informatica/s3.gif")} alt="card four" />
                    </figure>
                  </div>
                </li>

                <li class="cardn" id="card-5">
                  <div class="cardn-content">
                    <div>
                      <a href="#">
                        <h3>Informatica SAAS</h3>
                      </a>
                      <p>
                        Informatica Saas is Informatica's cloud-based offering, providing access to
                        data integration, quality, and governance tools via subscription. It
                        eliminates the need for on-premises infrastructure, offering scalability and
                        flexibility. Users can manage and analyze data efficiently, leveraging
                        Informatica's solutions hosted on the cloud for improved accessibility and
                        ease of deployment.
                      </p>
                    </div>
                    <figure>
                      <img src={require("./../../../images/informatica/s2.gif")} alt="card five" />
                    </figure>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// export default IservicesOld;

// import React from "react";
// import { NavLink } from "react-router-dom";

// const informaticaService = [
//   {
//     title: "Intelligent Data Management Cloud (IDMC)",
//     desc: "Intelligent Data Management Cloud optimizes data storage, access, and analysis through advanced AI algorithms. It efficiently organizes and secures vast amounts of data while providing actionable insights for businesses. Leveraging machine learning and automation, it streamlines data workflows, enhances decision-making, and ensures regulatory compliance.",
//     img: require("./../../../images/informatica/blockchain-2-gif.gif"),
//   },
//   {
//     title: "Master Data Management (MDM)",
//     desc: "It entails consolidating all pertinent information about individuals, locations, or entities within an organization into a unified master record. This comprehensive record is sourced from diverse internal and external data outlets and applications. MDM ensures data integrity and consistency across the enterprise, facilitating informed decision-making and enhancing operational efficiency.",
//     img: require("./../../../images/informatica/AD9T.gif"),
//   },
//   {
//     title: "Informatica SAAS",
//     desc: `Informatica Saas is Informatica's cloud-based offering, providing access to data integration, quality, and governance tools via subscription. It eliminates the need for on-premises infrastructure, offering scalability and flexibility. Users can manage and analyze data efficiently, leveraging Informatica's solutions hosted on the cloud for improved accessibility and ease of deployment.`,
//     img: require("./../../../images/informatica/s2.gif"),
//   },
//   {
//     title: "Data Quality",
//     desc: `Data quality denotes the suitability of a dataset for processing and analysis within the database, data warehouse, or analytics system. It assesses the dataset's capacity to be effectively utilized for various purposes beyond its original context. High-quality data ensures ease of processing and analysis, enabling organizations to derive valuable insights and make informed decisions.`,
//     img: require("./../../../images/informatica/s3.gif"),
//   },
//   {
//     title: "Data Governance",
//     desc: `Data governance encompasses principles, guidelines, and methodologies aimed at maintaining the reliability and consistency of organizational data. Effective data governance establishes repeatable processes for achieving these goals, fostering trust in data quality and integrity throughout the organization's operations and strategic initiatives.`,
//     img: require("./../../../images/informatica/s4.gif"),
//   },
// ];

// function Iservices() {
//   return (
//     <>
//       <section className="section-padding informatica-service-section">
//         <div className="container">
//           <div className="row">
//             <div className="col-lg-6 col-md-12">
//               <div className="informatica-section-title">
//                 <div className="is-title">
//                   <h2 class="">Type of Informatica Services</h2>
//                 </div>
//               </div>
//             </div>
//             {informaticaService.map((item, index) => (
//               <div className="col-lg-6 col-md-12">
//                 <div className="informatica-service-card">
//                   <div className="informatica-service-card-img-container">
//                     <div className="gif-img">
//                       <img src={item.img} alt="" />
//                     </div>
//                   </div>

//                   <div className="informatica-service-card-content-container">
//                     <div className="infoServiceTitle">
//                       <h3>{item.title}</h3>
//                     </div>
//                     <div className="infoServiceDesc">
//                       <p>{item.desc}</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

// export default Iservices;
