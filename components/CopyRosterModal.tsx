
import React, { useState, useMemo } from 'react';
import type { Employee } from '../types';

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);

const CopyIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);

interface CopyRosterModalProps {
  isOpen: boolean;
  onClose: () => void;
  sourceEmployee: Employee;
  allEmployees: Employee[];
  onConfirmCopy: (targetEmployeeIds: string[]) => void;
}

export const CopyRosterModal: React.FC<CopyRosterModalProps> = ({
  isOpen,
  onClose,
  sourceEmployee,
  allEmployees,
  onConfirmCopy,
}) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const departmentEmployees = useMemo(() => {
    return allEmployees.filter(
      e => e.department === sourceEmployee.department && e.id !== sourceEmployee.id
    );
  }, [allEmployees, sourceEmployee]);

  const handleSelectAll = (isChecked: boolean) => {
    if (isChecked) {
      setSelectedIds(departmentEmployees.map(e => e.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleCheckboxChange = (employeeId: string, isChecked: boolean) => {
    if (isChecked) {
      setSelectedIds(prev => [...prev, employeeId]);
    } else {
      setSelectedIds(prev => prev.filter(id => id !== employeeId));
    }
  };

  const handleSubmit = () => {
    if (selectedIds.length === 0) {
        alert("Please select at least one employee to copy the schedule to.");
        return;
    }
    onConfirmCopy(selectedIds);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg max-h-[80vh] flex flex-col">
        <div className="p-4 border-b flex justify-between items-center flex-shrink-0">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <CopyIcon className="w-5 h-5 text-indigo-600"/>
            Copy Roster for {sourceEmployee.name}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><XIcon className="w-5 h-5" /></button>
        </div>

        <div className="p-6 overflow-y-auto">
            <p className="text-sm text-gray-600 mb-4">
                Select employees from the <strong>{sourceEmployee.department}</strong> department to copy this schedule to. This will overwrite their existing schedule for the month.
            </p>
            {departmentEmployees.length > 0 ? (
                <div className="space-y-3">
                    <div className="flex items-center p-2 border-b">
                        <input
                            type="checkbox"
                            id="select-all"
                            className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                            checked={selectedIds.length > 0 && selectedIds.length === departmentEmployees.length}
                            onChange={e => handleSelectAll(e.target.checked)}
                        />
                        <label htmlFor="select-all" className="ml-3 block text-sm font-bold text-gray-700">
                            Select All / Deselect All
                        </label>
                    </div>
                    <div className="space-y-2">
                        {departmentEmployees.map(employee => (
                            <div key={employee.id} className="flex items-center p-2 hover:bg-gray-50 rounded-md">
                                <input
                                    type="checkbox"
                                    id={`employee-${employee.id}`}
                                    checked={selectedIds.includes(employee.id)}
                                    onChange={e => handleCheckboxChange(employee.id, e.target.checked)}
                                    className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                                />
                                <label htmlFor={`employee-${employee.id}`} className="ml-3 flex flex-col">
                                    <span className="text-sm font-medium text-gray-900">{employee.name}</span>
                                    <span className="text-xs text-gray-500">{employee.id} - {employee.designation}</span>
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="text-center py-8">
                    <p className="text-sm text-gray-500">No other employees found in this department.</p>
                </div>
            )}
        </div>

        <div className="p-4 border-t flex justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg shadow-sm hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={selectedIds.length === 0}
            className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed"
          >
            Confirm Copy ({selectedIds.length})
          </button>
        </div>
      </div>
    </div>
  );
};
