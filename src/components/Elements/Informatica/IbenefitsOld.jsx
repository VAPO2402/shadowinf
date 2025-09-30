import React from "react";

const ibenefits = [
  {
    icon: <i class="fa fa-database"></i>,
    heading: "Data Integration Efficiency",
    description:
      "Informatica PowerCenter streamlines the process of integrating data from disparate sources. It provides a unified platform and a wide range of connectors and adapters to extract data from various systems, databases, files, and applications. This reduces the complexity of data integration tasks and improves efficiency.",
  },
  {
    icon: <i class="fa fa-trophy"></i>,
    heading: "Data Quality Assurance",
    description:
      "Informatica PowerCenter includes data profiling, cleansing, and validation features. It enables you to define data quality rules, perform data profiling to identify anomalies and inconsistencies and implement data cleansing techniques. This ensures that the integrated data is accurate, consistent, and high-quality.",
  },
  {
    icon: <i class="fa fa-share"></i>,
    heading: "Data Transformation Flexibility",
    description:
      "Informatica PowerCenter offers a comprehensive set of transformation capabilities. It lets you quickly transform and manipulate data to meet the desired format, structure, and quality standards. The visual interface and drag-and-drop functionality make it user-friendly and accessible to technical and non-technical users.",
  },
  {
    icon: <i class="fa fa-area-chart"></i>,
    heading: "Workflow Automation",
    description:
      "Informatica PowerCenter offers a robust workflow management engine. It allows you to design and schedule workflows that orchestrate the execution of ETL tasks. Workflow automation reduces manual effort, ensures process consistency, and enables seamless data integration across systems. It also provides error handling and recovery mechanisms to handle exceptions and ensure data integrity.",
  },
  {
    icon: <i class="fa fa-bar-chart"></i>,
    heading: "Performance Optimization",
    description:
      "Informatica PowerCenter is designed to handle big data and support scalable data integration processes. It provides features such as parallel processing, data partitioning, and pushdown optimization, which enhance performance and optimize resource utilization. These capabilities enable efficient data processing, even in complex and high-volume scenarios.",
  },
  {
    icon: <i class="fa fa-stack-overflow"></i>,
    heading: "Metadata Management",
    description:
      "Informatica PowerCenter includes a metadata management framework that captures and manages metadata throughout the ETL process. This allows you to document and track the metadata related to source systems, transformations, mappings, and target systems. Metadata management facilitates data governance, impact analysis, and lineage tracking, improving visibility and traceability.",
  },
];

function Ibenefits() {
  return (
    <>
      <section id="advertisers" class="advertisers-service-sec pt-5 pb-5">
        <div class="container">
          <div class="row">
            <div className="col-xl-12 col-lg-12 col-md-12">
              <div className="m-b30 bg-white text-center">
                <h2 class="ert678">Top Benefits of Using ETL Tool in Informatica</h2>
                <p>
                  Using an ETL (Extract, Transform, Load) tool like Informatica PowerCenter offers
                  several data integration and management benefits.
                </p>
              </div>
            </div>
          </div>
          <div class="row mt-5 mt-md-4 row-cols-1 row-cols-sm-1 row-cols-md-3 justify-content-center">
            {ibenefits.map((item, index) => (
              <div class="col-md-4 mb-5" key={index}>
                <div class="service-card">
                  <div class="icon-wrapper">{item.icon}</div>
                  <h3>{item.heading}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <div className="section-full  mobile-page-padding dfbb7680978 pt-5 p-b10 bg-repeat">
        <div className="container">
          <div className="row">
            <div className="col-xl-12 col-lg-12 col-md-12">
              <div className="m-b30 bg-white text-center">
                <h2 class="ert678">
                  Top Benefits of Using ETL Tool in Informatica
                </h2>
                <p>
                  Using an ETL (Extract, Transform, Load) tool like Informatica
                  PowerCenter offers several data integration and management
                  benefits.
                </p>
              </div>
            </div>
            {ibenefits.map((item, index) => (
              <div className="col-md-4" key={index}>
                <div class="card-wrap">
                  <div class="card-header three">{item.icon}</div>
                  <div class="card-content">
                    <h1 class="card-title">{item.heading}</h1>
                    <p class="card-text">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div> */}
    </>
  );
}

export default Ibenefits;
