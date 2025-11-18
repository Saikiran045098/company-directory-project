import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-64">
      <div className="flex items-center space-x-3 text-slate-600">
        <Loader2 className="animate-spin" />
        <span>Loading companies...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
