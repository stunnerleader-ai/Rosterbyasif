
import React from 'react';
import type { Shift } from '../types';

interface ShiftLegendProps {
  shifts: Shift[];
}

export const ShiftLegend: React.FC<ShiftLegendProps> = ({ shifts }) => {
  return (
    <div className="flex flex-row flex-wrap gap-3">
      {shifts.map(shift => (
        <div key={shift.id} className="flex items-center p-2 rounded-md hover:bg-gray-50">
          <div className={`w-12 h-8 flex-shrink-0 rounded-md flex items-center justify-center font-bold text-sm mr-4 ${shift.color} ${shift.textColor}`}>
            {shift.id}
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-700">{shift.name}</p>
            <p className="text-xs text-gray-500">{shift.duration} hours</p>
          </div>
        </div>
      ))}
    </div>
  );
};
