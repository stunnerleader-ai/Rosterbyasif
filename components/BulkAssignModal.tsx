
import React, { useState } from 'react';
import type { Employee, Shift } from '../types';

interface BulkAssignModalProps {
  mode: 'week' | 'month';
  employee: Employee;
  shifts: Shift[];
  weeksInMonth: { week: number, startDay: number, endDay: number }[];
  onClose: () => void;
  onApply: (shiftId: string, week?: { startDay: number, endDay: number }) => void;
}

const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);


export const BulkAssignModal: React.FC<BulkAssignModalProps> = ({
  mode,
  employee,
  shifts,
  weeksInMonth,
  onClose,
  onApply,
}) => {
  const [selectedShiftId, setSelectedShiftId] = useState<string>(shifts[0]?.id || '');
  const [selectedWeekIndex, setSelectedWeekIndex] = useState<number>(0);

  const handleSubmit = () => {
    if (!selectedShiftId) {
      alert('Please select a shift.');
      return;
    }
    const weekData = mode === 'week' ? weeksInMonth[selectedWeekIndex] : undefined;
    onApply(selectedShiftId, weekData);
  };

  const title = mode === 'week' ? 'Apply Shift for Week' : 'Apply Shift for Month';

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md">
        <div className="p-4 border-b flex justify-between items-center">
          <h3 className="text-lg font-semibold">{title} for {employee.name}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-800"><XIcon className="w-5 h-5" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label htmlFor="shift-select" className="block text-sm font-medium text-gray-700 mb-1">Select Shift</label>
            <select
              id="shift-select"
              value={selectedShiftId}
              onChange={(e) => setSelectedShiftId(e.target.value)}
              className="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
            >
              {shifts.map(shift => (
                <option key={shift.id} value={shift.id}>{shift.id} - {shift.name}</option>
              ))}
            </select>
          </div>
          {mode === 'week' && (
            <div>
              <label htmlFor="week-select" className="block text-sm font-medium text-gray-700 mb-1">Select Week</label>
              <select
                id="week-select"
                value={selectedWeekIndex}
                onChange={(e) => setSelectedWeekIndex(Number(e.target.value))}
                className="w-full bg-gray-50 border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
              >
                {weeksInMonth.map((week, index) => (
                  <option key={week.week} value={index}>Week {week.week} (Day {week.startDay} - {week.endDay})</option>
                ))}
              </select>
            </div>
          )}
        </div>
        <div className="p-4 border-t flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg shadow-sm hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};
