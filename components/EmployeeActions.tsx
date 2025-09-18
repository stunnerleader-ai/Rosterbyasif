
import React, { useState, useRef, useEffect } from 'react';
import type { Employee, Shift } from '../types';
import { BulkAssignModal } from './BulkAssignModal';

const MoreVerticalIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="1"></circle>
        <circle cx="12" cy="5" r="1"></circle>
        <circle cx="12" cy="19" r="1"></circle>
    </svg>
);

const CalendarDaysIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
        <path d="M8 14h.01"></path><path d="M12 14h.01"></path>
        <path d="M16 14h.01"></path><path d="M8 18h.01"></path>
        <path d="M12 18h.01"></path><path d="M16 18h.01"></path>
    </svg>
);

const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
        <line x1="16" y1="2" x2="16" y2="6"></line>
        <line x1="8" y1="2" x2="8" y2="6"></line>
        <line x1="3" y1="10" x2="21" y2="10"></line>
    </svg>
);

const CopyIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
    </svg>
);


interface EmployeeActionsProps {
    employee: Employee;
    shifts: Shift[];
    weeksInMonth: { week: number, startDay: number, endDay: number }[];
    onApplyForWeek: (employeeId: string, week: { startDay: number, endDay: number }, shiftId: string) => void;
    onApplyForMonth: (employeeId: string, shiftId: string) => void;
    onOpenCopyModal: (sourceEmployee: Employee) => void;
}

export const EmployeeActions: React.FC<EmployeeActionsProps> = ({ 
    employee, shifts, weeksInMonth, onApplyForWeek, onApplyForMonth, onOpenCopyModal 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'week' | 'month' | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopy = () => {
    onOpenCopyModal(employee);
    setIsOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full hover:bg-gray-200 text-gray-500"
        aria-label="More actions"
      >
        <MoreVerticalIcon className="w-5 h-5" />
      </button>

      {isOpen && (
        <div className="absolute z-30 right-0 mt-1 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 py-1">
          <button
            onClick={() => { setModalMode('week'); setIsOpen(false); }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
          >
            <CalendarDaysIcon className="w-4 h-4" /> Apply Shift for Week
          </button>
          <button
            onClick={() => { setModalMode('month'); setIsOpen(false); }}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
          >
            <CalendarIcon className="w-4 h-4" /> Apply Shift for Month
          </button>
          <div className="border-t my-1"></div>
          <button
            onClick={handleCopy}
            className="w-full flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 text-left"
          >
            <CopyIcon className="w-4 h-4" /> Copy Roster...
          </button>
        </div>
      )}

      {modalMode && (
          <BulkAssignModal 
            mode={modalMode}
            employee={employee}
            shifts={shifts}
            weeksInMonth={weeksInMonth}
            onClose={() => setModalMode(null)}
            onApply={(shiftId, week) => {
                if (modalMode === 'week' && week) {
                    onApplyForWeek(employee.id, week, shiftId);
                } else if (modalMode === 'month') {
                    onApplyForMonth(employee.id, shiftId);
                }
                setModalMode(null);
            }}
          />
      )}
    </div>
  );
};
