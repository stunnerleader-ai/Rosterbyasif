
import React, { useMemo } from 'react';
import type { Employee, Roster, Shift } from '../types';
import { ShiftCell } from './ShiftCell';
import { EmployeeActions } from './EmployeeActions';

interface RosterTableProps {
  employees: Employee[];
  shifts: Shift[];
  roster: Roster;
  assignShift: (employeeId: string, day: number, shiftId: string) => void;
  currentDate: Date;
  daysInMonth: number;
  weeksInMonth: { week: number, startDay: number, endDay: number }[];
  onApplyForWeek: (employeeId: string, week: { startDay: number, endDay: number }, shiftId: string) => void;
  onApplyForMonth: (employeeId: string, shiftId: string) => void;
  onOpenCopyModal: (sourceEmployee: Employee) => void;
  approvedLeaves: Record<string, Record<number, boolean>>;
  approvedOffsiteDuties: Record<string, Record<number, boolean>>;
}

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const RosterTable: React.FC<RosterTableProps> = ({
  employees,
  shifts,
  roster,
  assignShift,
  currentDate,
  daysInMonth,
  weeksInMonth,
  onApplyForWeek,
  onApplyForMonth,
  onOpenCopyModal,
  approvedLeaves,
  approvedOffsiteDuties,
}) => {
  const shiftsMap = useMemo(() => {
    return shifts.reduce((acc, shift) => {
      acc[shift.id] = shift;
      return acc;
    }, {} as Record<string, Shift>);
  }, [shifts]);

  const rosterCalculations = useMemo(() => {
    const calculations: Record<string, { workedDays: number; totalHours: number; restDays: number }> = {};
    employees.forEach(employee => {
      let workedDays = 0;
      let totalHours = 0;
      let restDays = 0;
      const employeeShifts = roster[employee.id] || {};
      for (let day = 1; day <= daysInMonth; day++) {
        const isLeave = approvedLeaves[employee.id]?.[day];
        const isOffsite = approvedOffsiteDuties[employee.id]?.[day];
        const shiftId = isLeave ? 'L' : isOffsite ? 'OD' : employeeShifts[day];
        
        if (shiftId) {
          const shift = shiftsMap[shiftId];
          if (shift) {
            if (shift.duration > 0) {
              workedDays++;
              totalHours += shift.duration;
            } else if (shift.id === 'R') {
              restDays++;
            }
          }
        }
      }
      calculations[employee.id] = { workedDays, totalHours, restDays };
    });
    return calculations;
  }, [roster, employees, daysInMonth, shiftsMap, approvedLeaves, approvedOffsiteDuties]);

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50 sticky top-0 z-10">
          <tr>
            <th scope="col" className="sticky left-0 bg-gray-50 z-20 px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4 min-w-[300px]">Employee</th>
            <th scope="col" className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[60px]">Actions</th>
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1;
              const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
              const dayOfWeek = date.getDay();
              const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
              return (
                <th key={day} scope="col" className={`py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-12 ${isWeekend ? 'bg-gray-100' : ''}`}>
                  <div>{day}</div>
                  <div className="font-normal">{WEEKDAYS[dayOfWeek]}</div>
                </th>
              );
            })}
            <th scope="col" className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[80px] sticky z-10 bg-gray-50 right-[240px]">Worked Days</th>
            <th scope="col" className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[80px] sticky z-10 bg-gray-50 right-[160px]">Total R/Off</th>
            <th scope="col" className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[80px] sticky z-10 bg-gray-50 right-[80px]">Total Days</th>
            <th scope="col" className="px-2 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[80px] sticky z-10 bg-gray-50 right-0">Total Hours</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {employees.map((employee, index) => {
            const calcs = rosterCalculations[employee.id] || { workedDays: 0, totalHours: 0, restDays: 0 };
            return (
              <tr key={employee.id} className="hover:bg-gray-50">
                <td className="sticky left-0 bg-white hover:bg-gray-50 z-10 px-4 py-3 whitespace-nowrap">
                  <div className="flex items-center">
                     <div className="w-8 h-8 flex-shrink-0 bg-gray-200 rounded-full flex items-center justify-center text-sm font-bold text-gray-600 mr-3">{index + 1}</div>
                    <div>
                        <div className="font-medium text-gray-900">{employee.name}</div>
                        <div className="text-sm text-gray-500">{employee.id} - {employee.designation}</div>
                        <div className="text-xs text-gray-400 truncate max-w-xs">{employee.department} / {employee.section}</div>
                    </div>
                  </div>
                </td>
                <td className="px-2 py-3 whitespace-nowrap text-center">
                  <EmployeeActions 
                    employee={employee}
                    shifts={shifts}
                    weeksInMonth={weeksInMonth}
                    onApplyForWeek={onApplyForWeek}
                    onApplyForMonth={onApplyForMonth}
                    onOpenCopyModal={onOpenCopyModal}
                  />
                </td>
                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1;
                  const isLeaveDay = approvedLeaves[employee.id]?.[day];
                  const isOffsiteDay = approvedOffsiteDuties[employee.id]?.[day];
                  const shiftId = isLeaveDay ? 'L' : isOffsiteDay ? 'OD' : roster[employee.id]?.[day];

                  return (
                    <ShiftCell
                      key={`${employee.id}-${day}`}
                      shiftId={shiftId}
                      shifts={shifts}
                      shiftsMap={shiftsMap}
                      onSelectShift={(newShiftId) => assignShift(employee.id, day, newShiftId)}
                      isLeaveDay={isLeaveDay}
                      isOffsiteDay={isOffsiteDay}
                    />
                  );
                })}
                <td className="px-2 py-3 whitespace-nowrap text-center font-medium text-gray-700 sticky z-10 bg-white hover:bg-gray-50 right-[240px]">{calcs.workedDays}</td>
                <td className="px-2 py-3 whitespace-nowrap text-center font-medium text-blue-600 sticky z-10 bg-white hover:bg-gray-50 right-[160px]">{calcs.restDays}</td>
                <td className="px-2 py-3 whitespace-nowrap text-center font-medium text-gray-700 sticky z-10 bg-white hover:bg-gray-50 right-[80px]">{daysInMonth}</td>
                <td className="px-2 py-3 whitespace-nowrap text-center font-bold text-indigo-600 sticky z-10 bg-white hover:bg-gray-50 right-0">{calcs.totalHours.toFixed(1)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
