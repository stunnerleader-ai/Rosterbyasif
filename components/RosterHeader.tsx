
import React from 'react';

const FileTextIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
    </svg>
);

const ListTreeIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 12h-8"></path><path d="M21 6H8"></path><path d="M21 18h-8"></path>
        <path d="M3 6v4c0 1.1.9 2 2 2h3"></path><path d="M3 10v4c0 1.1.9 2 2 2h3"></path>
    </svg>
);

const PlusCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="16"></line>
        <line x1="8" y1="12" x2="16" y2="12"></line>
    </svg>
);


interface RosterHeaderProps {
  onPrint: () => void;
  onToggleLegend: () => void;
  onToggleShiftEditor: () => void;
}

export const RosterHeader: React.FC<RosterHeaderProps> = ({ onPrint, onToggleLegend, onToggleShiftEditor }) => {
  return (
    <header className="bg-white shadow-sm rounded-lg p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <div className="text-center sm:text-left">
        <h1 className="text-3xl font-bold text-gray-800">Roster Management</h1>
        <p className="text-sm text-gray-500">AI-Powered Employee Scheduling</p>
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-2 w-full sm:w-auto">
        <button 
            onClick={onPrint}
            className="flex items-center gap-2 bg-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm hover:bg-gray-300 transition-colors w-full sm:w-auto justify-center">
            <FileTextIcon className="w-4 h-4" /> Print Report
        </button>
        <button 
            onClick={onToggleLegend}
            className="flex items-center gap-2 bg-gray-200 text-gray-700 px-3 py-2 rounded-md text-sm hover:bg-gray-300 transition-colors w-full sm:w-auto justify-center">
            <ListTreeIcon className="w-4 h-4" /> Shift Legend
        </button>
        <button 
            onClick={onToggleShiftEditor}
            className="flex items-center gap-2 bg-pkv-blue text-white px-3 py-2 rounded-md text-sm hover:bg-pkv-blue/90 transition-colors w-full sm:w-auto justify-center">
            <PlusCircleIcon className="w-4 h-4" /> Add New Shift
        </button>
      </div>
    </header>
  );
};
