import React from 'react';

const CompanyTable = ({ companies }) => {
  return (
    <div className="overflow-x-auto bg-white rounded-xl shadow">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left text-sm font-medium">Company</th>
            <th className="px-4 py-3 text-left text-sm font-medium">Industry</th>
            <th className="px-4 py-3 text-left text-sm font-medium">Location</th>
            <th className="px-4 py-3 text-right text-sm font-medium">Employees</th>
            <th className="px-4 py-3 text-right text-sm font-medium">Revenue</th>
            <th className="px-4 py-3 text-right text-sm font-medium">Founded</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {companies.map(company => (
            <tr key={company.id}>
              <td className="px-4 py-3">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{company.logo}</div>
                  <div>
                    <div className="font-medium">{company.name}</div>
                    <div className="text-sm text-slate-600 line-clamp-2">{company.description}</div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">{company.industry}</td>
              <td className="px-4 py-3">{company.location}</td>
              <td className="px-4 py-3 text-right">{company.employees.toLocaleString()}</td>
              <td className="px-4 py-3 text-right">{company.revenue}</td>
              <td className="px-4 py-3 text-right">{company.founded}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CompanyTable;
