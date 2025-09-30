import React from "react";
import { NavLink } from "react-router-dom";
import Header2 from "./../Common/Header3";
import Footer2 from "./../Common/Footer2";
import Banner from "./../Elements/CaseStudy/Banner";
import { default as Breadcrumbs } from "../Sections/Breadcrumbs";

import { Helmet } from "react-helmet";
import "../../../node_modules/react-image-gallery/styles/css/image-gallery.css";

const realstate = [
  {
    image: require("./../../images/ozone_ayurvedics/desktop_banner.webp"),
    title: "Ozone Ayurvedics",
    category: "Beauty Products",
    URL: "/case-study-ozoneayurvedics",
  },
  {
    image: require("./../../images/santosh_academia/desktop_banner.webp"),
    title: "Santosh Academia",
    category: "Education Institute",
    URL: "/case-study-santoshacademia",
  },
  {
    image: require("./../../images/nail_rituals/desktop_banner.webp"),
    title: "Nail Rituals",
    category: "Nail Salon",
    URL: "/case-study-nailrituals",
  },
  {
    image: require("./../../images/olivastu/desktop_banner.webp"),
    title: "Olivastu Ltd.",
    category: "Smoking Accessories",
    URL: "/case-study-olivastu",
  },
  {
    image: require("./../../images/massist/desktop_banner.webp"),
    title: "Massist CRM",
    category: "CRM Software Solutions",
    URL: "/case-study-massistcrm",
  },
  {
    image: require("./../../images/new/vital_desktop_banner.webp"),
    title: "Vital UK",
    category: "Healthcare",
    URL: "/case-study-vital-uk",
  },
  {
    image: require("./../../images/ssr_studio/desktop_banner.webp"),
    title: "SSR Studio USA",
    category: "Hair Stylist & Makeup Artist",
    URL: "/case-study-ssrstudio",
  },
  {
    image: require("./../../images/stteresa/stteresa-pc.webp"),
    title: "St. Teresa School",
    category: "Education",
    URL: "/case-study-stteresa",
  },
  {
    image: require("./../../images/allways/desktop_banner.webp"),
    title: "Allways Logistics Group",
    category: "Logistics",
    URL: "/case-study-allwayslogistics",
  },
  {
    image: require("./../../images/ashoka/desktop.webp"),
    title: "Ashoka Institute",
    category: "College",
    URL: "/case-study-ashoka-institute",
  },
  {
    image: require("./../../images/sara/desktop.webp"),
    title: "Sara Consultancy",
    category: "Consultancy",
    URL: "/case-study-sara-consultancy",
  },
  {
    image: require("./../../images/david/desktop_banner.webp"),
    title: "David The Tree Guy",
    category: "Tree Arborist",
    URL: "/case-study-davidthetreeguy",
  },
  {
    image: require("./../../images/roadload/desktop_banner.webp"),
    title: "EcoXpress Roadload",
    category: "Logistics",
    URL: "/case-study-roadload",
  },
  {
    image: require("./../../images/meridianivf/desktop_banner.webp"),
    title: "Meridian IVF",
    category: "Hospital",
    URL: "/case-study-meridianivf",
  },
  {
    image: require("./../../images/tatvabir/desktop_banner.webp"),
    title: "Tatva Bir Resort",
    category: "Hotel & Resort",
    URL: "/case-study-tatvabirresort",
  },
  {
    image: require("./../../images/mydentalkraft/desktop_banner.webp"),
    title: "My Dental Kraft",
    category: "Dental Clinic",
    URL: "/case-study-mydentalkraft",
  },
  {
    image: require("./../../images/shri_mahalaxmi_associates/desktop_banner.webp"),
    title: "Shri Mahalaxmi Associates",
    category: "Real Estate",
    URL: "/case-study-shrimahalaxmiassociates",
  },
  {
    image: require("./../../images/engravers_sign/desktop_banner.webp"),
    title: "Engravers Sign",
    category: "Decorative Interiors",
    URL: "/case-study-engraverssign",
  },
  {
    image: require("./../../images/jindal_tiles/desktop_banner.webp"),
    title: "Jindal Tiles",
    category: "Interiors & Furnitures",
    URL: "/case-study-jindaltiles",
  },
  {
    image: require("./../../images/advanced_amorphous/desktop_banner.webp"),
    title: "Advanced Amorphous",
    category: "Electrical Insulation Materials Provider",
    URL: "/case-study-advanced-amorphous",
  },
  {
    image: require("./../../images/trishul/desktop_banner.webp"),
    title: "Trishul Engineering Co",
    category: "Transformer Manufacturer",
    URL: "/case-study-trishul",
  },
  {
    image: require("./../../images/300_experts/desktop_banner.webp"),
    title: "300 Experts",
    category: "Real Estate ",
    URL: "/case-study-300-experts",
  },
  {
    image: require("./../../images/geetanjalidentals/desktop_banner.webp"),
    title: "Geetanjali 32 Dentals",
    category: "Dental Care ",
    URL: "/case-study-geetanjali-dentals",
  },
  {
    image: require("./../../images/sg_public/desktop_banner.webp"),
    title: "SG Public School",
    category: "Education ",
    URL: "/case-study-sg-public-school",
  },
  {
    image: require("./../../images/symmetry/desktop_banner.webp"),
    title: "Symmetry Dentals",
    category: "Dental Care ",
    URL: "/case-study-symmetry-dentals",
  },
  {
    image: require("./../../images/microtek/desktop_banner.webp"),
    title: "Microtek Group Of Institutions",
    category: "Education",
    URL: "/case-study-microtek-group",
  },
  {
    image: require("./../../images/vitalindia/desktop_banner.webp"),
    title: "Vital Radiology",
    category: "Healthcare",
    URL: "/case-study-vital-india",
  },
  {
    image: require("./../../images/glowskindental/desktop_banner.webp"),
    title: "Glow Skin & Dental Clinic",
    category: "Healthcare",
    URL: "/case-study-glow-skin-dental",
  },
  {
    image: require("./../../images/esheesh/desktop_banner.webp"),
    title: "E-sheesh",
    category: "Smoking Accessories",
    URL: "/case-study-esheesh",
  },
  {
    image: require("./../../images/ivorycounty_aggr/desktop_banner.webp"),
    title: "Ivory County",
    category: "Real Estate",
    URL: "/case-study-ivorycounty",
  },
  {
    image: require("./../../images/veedam/desktop_banner.webp"),
    title: "Vedam Pre-school",
    category: "Education",
    URL: "/case-study-worldofvedam",
  },
  {
    image: require("./../../images/au_sunflower/desktop_banner.webp"),
    title: "AU Sunflower",
    category: "Real Estate",
    URL: "/case-study-ausunflower",
  },
  {
    image: require("./../../images/om_sai_driving/desktop_banner.webp"),
    title: "Om Sai Driving School",
    category: "Driving School",
    URL: "/case-study-omsaidriving",
  },
  {
    image: require("./../../images/gctc/desktop_banner.webp"),
    title: "Global Counter Terrorism Council",
    category: "Government Affliated Think Tank",
    URL: "/case-study-gctc",
  },
  {
    image: require("./../../images/dipm_council/desktop_banner.webp"),
    title: "DIPM Council",
    category: "Government Affliated Think Tank",
    URL: "/case-study-dipm-council",
  },
  {
    image: require("./../../images/cen_jows/desktop_banner.webp"),
    title: "CENJOWS",
    category: "Government Affliated Think Tank",
    URL: "/case-study-cenjows",
  },
  {
    image: require("./../../images/andosa/desktop_banner.webp"),
    title: "Andosa Lab",
    category: "Healtcare & Beauty",
    URL: "/case-study-andosa",
  },
  {
    image: require("./../../images/imr_media/desktop_banner.webp"),
    title: "IMR Media",
    category: "Government Affliated Think Tank",
    URL: "/case-study-imr-media",
  },
  {
    image: require("./../../images/hqids/Screenshot 2024-09-13 122147.png"),
    title: "HQIDS",
    category: "Ministry of Defence, Government of India",
    URL: "/case-study-hqids",
  },
  {
    image: require("./../../images/managecaptive/desktop_banner.webp"),
    title: "Manage Captive",
    category: "Offshore Hiring",
    URL: "/case-study-managecaptive",
  },
  {
    image: require("./../../images/infiwidow/desktop_banner.webp"),
    title: "Infiwindow",
    category: "Frameless Glass",
    URL: "/case-study-infiwindow",
  },
  {
    image: require("./../../images/starkids/desktop_banner.webp"),
    title: "Starkids",
    category: "Education",
    URL: "/case-study-starkids",
  },
  {
    image: require("./../../images/Nascentkraft/desktop_banner.webp"),
    title: "Nascentkraft",
    category: "Manufacturing",
    URL: "/case-study-nascentkraft",
  },
  {
    image: require("./../../images/Beneesse/desktop_banner.webp"),
    title: "Bene Esse",
    category: "Pharmaceutical",
    URL: "/case-study-beneesse",
  },
];



class ShopDetail extends React.Component {
  componentDidMount() {
    function loadScript(src) {
      return new Promise(function (resolve, reject) {
        var script = document.createElement("script");
        script.src = src;
        script.addEventListener("load", function () {
          resolve();
        });
        script.addEventListener("error", function (e) {
          reject(e);
        });
        document.body.appendChild(script);
        document.body.removeChild(script);
      });
    }

    loadScript("./assets/js/custom.js");
  }
  render() {
    return (
      <>
        <Helmet>
          <title>Explore Success Stories of Shadow infosystem Pvt Ltd</title>
          <meta
            name="description"
            content="Know our transformative case studies showcasing Shadow infosystem’s innovative solutions, empowering businesses to thrive in the digital landscape."
          />
          <meta
            name="keywords"
            content="Website Development Company in Noida"
          />
          <link
            rel="canonical"
            href="https://www.shadowinfosystem.com/case-study"
          />
        </Helmet>
        <Header2 />
        <div className="page-content bg-white">
          <Breadcrumbs 
            items={[
              { label: "Home", path: "/", showIcon: true },
              { label: "Case Studies", path: null, isCurrent: true }
            ]}
          />
          <Banner />

          {/* Case Study Section START */}
          <div className="py-16 lg:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              {/* Section Header */}
              <div className="text-center mb-16">
                <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
                  Success Hub: Customer Stories, Successful Case Study
                </h2>
                <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
                  There are so many things to think about, like whether the agency can actually deliver on their promises or if they'll drain your cash every month with no return.
                </p>
              </div>

              {/* Case Study Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {realstate.map((item, index) => (
                  <div key={index} className="group">
                    <NavLink to={item.URL} target="_blank" className="block">
                      <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                        {/* Image Container */}
                        <div className="relative h-72 overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>

                          {/* Category Badge */}
                          <div className="absolute top-4 left-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-600 text-white shadow-lg">
                              {item.category}
                            </span>
                          </div>
                        </div>

                        {/* Content Container */}
                        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                          <h3 className="text-xl font-bold mb-2 group-hover:text-teal-300 transition-colors duration-300">
                            {item.title}
                          </h3>
                          <p className="text-slate-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                            Explore our comprehensive solution and results
                          </p>

                          {/* View Details Button */}
                          <div className="transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200">
                            <span className="inline-flex items-center px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-medium rounded-lg transition-colors duration-300 shadow-lg hover:shadow-xl">
                              View Details
                              <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                              </svg>
                            </span>
                          </div>
                        </div>

                        {/* Hover Border Effect */}
                        <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-teal-600/30 transition-colors duration-500"></div>
                      </div>
                    </NavLink>
                  </div>
                ))}
              </div>

              
            </div>
          </div>
          {/* Case Study Section END */}
        </div>
        <Footer2 />
      </>
    );
  }
}

export default ShopDetail;
