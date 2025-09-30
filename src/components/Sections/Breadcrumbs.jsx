import React from "react";
import { NavLink } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumbs = ({ 
  items = [
    { label: "Home", path: "/", showIcon: true },
    { label: "Services", path: "/services" },
    { label: "Website Development", path: null, isCurrent: true }
  ],
  className = "",
  iconColor = "#226b6d",
  backgroundColor = "bg-emerald-50",
  textColor = "text-emerald-700"
}) => {
  return (
    <nav className={`bg-transparent ${className}`} aria-label="Breadcrumb">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-2 mt-2 mb-0">
        <ol className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl relative z-10 text-xs md:text-sm list-none pl-0" style={{ listStyle: 'none' }}>
          {items.map((item, index) => (
            <React.Fragment key={index}>
              {index > 0 && (
                <li className="text-slate-400" aria-hidden="true">
                  <ChevronRight size={14} />
                </li>
              )}
              <li>
                {item.path && !item.isCurrent ? (
                  <NavLink 
                    to={item.path} 
                    className="flex items-center gap-1.5 text-slate-700 hover:text-slate-900"
                  >
                    {item.showIcon && (
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded-md ${backgroundColor} ${textColor}`}>
                        <Home size={12} />
                      </span>
                    )}
                    <span className={`${item.showIcon ? "hidden sm:inline" : ""} px-1.5 py-0.5 rounded-md bg-white`}>{item.label}</span>
                  </NavLink>
                ) : (
                  <span className="text-slate-800 font-medium px-1.5 py-0.5 rounded-md bg-white">{item.label}</span>
                )}
              </li>
            </React.Fragment>
          ))}
        </ol>
      </div>
    </nav>
  );
};

export default Breadcrumbs;
