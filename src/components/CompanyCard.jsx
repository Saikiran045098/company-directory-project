import React from "react";
import { Briefcase, MapPin, Users, TrendingUp } from "lucide-react";

const CompanyCard = ({ company }) => {
  return (
    <div className=" bg-white  rounded-2xl  shadow-md  hover:shadow-xl  transition-all  duration-300  p-5  border  border-slate-100 hover:-translate-y-1
    ">
      
      {/* Top Section */}
      <div className="flex items-center space-x-4">
        <div className="
          h-14 w-14 
          flex items-center justify-center 
          rounded-xl 
          bg-gradient-to-br from-indigo-500 to-purple-500 
          text-white text-3xl shadow-inner
        ">
          {company.logo}
        </div>

        <div>
          <h3 className="text-xl font-semibold text-slate-800">
            {company.name}
          </h3>
          <p className="text-sm text-slate-600 line-clamp-2">
            {company.description}
          </p>
        </div>
      </div>

      {/* Details Grid */}
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
        <div className="flex items-center space-x-2 text-slate-700">
          <Briefcase size={16} className="text-indigo-600" />
          <span>{company.industry}</span>
        </div>

        <div className="flex items-center space-x-2 text-slate-700">
          <MapPin size={16} className="text-red-500" />
          <span>{company.location}</span>
        </div>

        <div className="flex items-center space-x-2 text-slate-700">
          <Users size={16} className="text-green-600" />
          <span>{company.employees.toLocaleString()} employees</span>
        </div>

        <div className="flex items-center space-x-2 text-slate-700">
          <TrendingUp size={16} className="text-emerald-600" />
          <span>{company.revenue} revenue</span>
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 pt-3 border-t border-slate-200 text-sm text-slate-500">
        Founded <span className="font-medium text-slate-700">{company.founded}</span>
      </div>
    </div>
  );
};

export default CompanyCard;
