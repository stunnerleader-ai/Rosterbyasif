
import React, { useState, useRef, useEffect } from 'react';
import type { Shift } from '../types';

interface ShiftCellProps {
  shiftId: string | undefined;
  shifts: Shift[];
  shiftsMap: Record<string, Shift>;
  onSelectShift: (shiftId: string) => void;
  isLeaveDay?: boolean;
  isOffsiteDay?: boolean;
}

export const ShiftCell: React.FC<ShiftCellProps> = ({ shiftId, shifts, shiftsMap, onSelectShift, isLeaveDay, isOffsiteDay }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const currentShift = shiftId ? shiftsMap[shiftId] : null;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (selectedShiftId: string) => {
    onSelectShift(selectedShiftId);
    setIsOpen(false);
  };

  const cellColor = currentShift ? currentShift.color : 'bg-white';
  const textColor = currentShift ? currentShift.textColor : 'text-gray-700';
  const isDisabled = isLeaveDay || isOffsiteDay;

  const getTitle = () => {
    if (isLeaveDay) return "Employee on approved leave";
    if (isOffsiteDay) return "Employee on offsite duty";
    if (currentShift) return `${currentShift.name} (${currentShift.duration} hrs)`;
    return "Click to assign shift";
  };

  return (
    <td className="relative p-0.5">
      <div ref={ref} className="w-full h-full">
        <button
          onClick={() => setIsOpen(!isOpen)}
          disabled={isDisabled}
          className={`w-10 h-16 flex items-center justify-center font-bold text-sm rounded-md transition-all duration-200 ${
            isDisabled
              ? 'cursor-not-allowed opacity-80'
              : 'cursor-pointer hover:ring-2 hover:ring-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500'
          } ${cellColor} ${textColor}`}
          title={getTitle()}
        >
          {currentShift ? currentShift.id : '-'}
        </button>
        {isOpen && !isDisabled && (
          <div className="absolute z-30 mt-1 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 py-1">
            {shifts.map((shift) => (
              <a
                key={shift.id}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(shift.id);
                }}
                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
              >
                <div className="flex items-center">
                    <span className={`w-3 h-3 rounded-full mr-3 ${shift.color}`}></span>
                    <span>{shift.id} - {shift.name}</span>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </td>
  );
};
