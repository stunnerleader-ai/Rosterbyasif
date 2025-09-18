
import React, { useState, useMemo, useCallback } from 'react';
import { RosterHeader } from './components/RosterHeader';
import { RosterTable } from './components/RosterTable';
import { EmployeeEditor } from './components/EmployeeEditor';
import { ShiftEditor } from './components/ShiftEditor';
import { ShiftLegend } from './components/ShiftLegend';
import { RosterWorkflow } from './components/RosterWorkflow';
import { AiRosterGenerator } from './components/AiRosterGenerator';
import { CopyRosterModal } from './components/CopyRosterModal';
import type { Employee, Roster, Shift, RosterStatus } from './types';
import { INITIAL_EMPLOYEES, INITIAL_SHIFTS } from './constants';
import { useLocalStorage } from './hooks/useLocalStorage';

const App: React.FC = () => {
    const [employees, setEmployees] = useLocalStorage<Employee[]>('employees', INITIAL_EMPLOYEES);
    const [shifts, setShifts] = useLocalStorage<Shift[]>('shifts', INITIAL_SHIFTS);
    const [roster, setRoster] = useLocalStorage<Roster>('roster', {});
    const [currentDate, setCurrentDate] = useState(new Date());
    const [rosterStatus, setRosterStatus] = useLocalStorage<RosterStatus>('rosterStatus', 'Draft');

    // Modal states
    const [isAiModalOpen, setIsAiModalOpen] = useState(false);
    const [isCopyModalOpen, setIsCopyModalOpen] = useState(false);
    const [isShiftEditorVisible, setIsShiftEditorVisible] = useState(false);
    const [isLegendVisible, setIsLegendVisible] = useState(true);
    const [sourceEmployeeForCopy, setSourceEmployeeForCopy] = useState<Employee | null>(null);
    
    // Using dummy data for approved leaves and duties for demonstration
    const approvedLeaves: Record<string, Record<number, boolean>> = { 'PKLI-HR-01-0002': { 5: true, 6: true } };
    const approvedOffsiteDuties: Record<string, Record<number, boolean>> = { 'PKLI-HR-01-0003': { 10: true } };

    const dateInfo = useMemo(() => {
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDayOfMonth = new Date(year, month, 1).getDay();
        
        const weeks = [];
        let week = 1;
        let startDay = 1;
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            if (date.getDay() === 0 || day === daysInMonth) { // Sunday or end of month
                weeks.push({ week, startDay, endDay: day });
                week++;
                startDay = day + 1;
            }
        }
        
        return { daysInMonth, weeksInMonth: weeks };
    }, [currentDate]);

    const assignShift = useCallback((employeeId: string, day: number, shiftId: string) => {
        setRoster(prevRoster => ({
            ...prevRoster,
            [employeeId]: {
                ...prevRoster[employeeId],
                [day]: shiftId
            }
        }));
    }, [setRoster]);
    
    const handleRosterUpdate = (newRoster: Roster) => {
        setRoster(newRoster);
        setIsAiModalOpen(false);
    };

    const handleAddEmployee = (employee: Employee) => {
        setEmployees(prev => [...prev, employee]);
    };

    const handleAddShift = (shift: Shift) => {
        setShifts(prev => [...prev, shift]);
        setIsShiftEditorVisible(false);
    };

    const handleApplyForWeek = (employeeId: string, week: { startDay: number, endDay: number }, shiftId: string) => {
        setRoster(prevRoster => {
            const newEmployeeRoster = { ...prevRoster[employeeId] };
            for (let day = week.startDay; day <= week.endDay; day++) {
                newEmployeeRoster[day] = shiftId;
            }
            return { ...prevRoster, [employeeId]: newEmployeeRoster };
        });
    };

    const handleApplyForMonth = (employeeId: string, shiftId: string) => {
        setRoster(prevRoster => {
            const newEmployeeRoster = { ...prevRoster[employeeId] };
            for (let day = 1; day <= dateInfo.daysInMonth; day++) {
                newEmployeeRoster[day] = shiftId;
            }
            return { ...prevRoster, [employeeId]: newEmployeeRoster };
        });
    };

    const handleOpenCopyModal = (sourceEmployee: Employee) => {
        setSourceEmployeeForCopy(sourceEmployee);
        setIsCopyModalOpen(true);
    };

    const handleConfirmCopy = (targetEmployeeIds: string[]) => {
        if (!sourceEmployeeForCopy) return;
        const sourceRoster = roster[sourceEmployeeForCopy.id];
        if (!sourceRoster) return;

        setRoster(prevRoster => {
            const newRoster = { ...prevRoster };
            targetEmployeeIds.forEach(targetId => {
                newRoster[targetId] = { ...sourceRoster };
            });
            return newRoster;
        });
        setIsCopyModalOpen(false);
        setSourceEmployeeForCopy(null);
    };

    const changeMonth = (delta: number) => {
        setCurrentDate(prevDate => {
            const newDate = new Date(prevDate);
            newDate.setMonth(newDate.getMonth() + delta);
            return newDate;
        });
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 space-y-6">
            <RosterHeader 
              onPrint={handlePrint}
              onToggleLegend={() => setIsLegendVisible(v => !v)} 
              onToggleShiftEditor={() => setIsShiftEditorVisible(v => !v)} 
            />

            <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm">
                <button onClick={() => changeMonth(-1)} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">&lt; Prev Month</button>
                <h2 className="text-2xl font-bold text-gray-800">
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </h2>
                <button onClick={() => changeMonth(1)} className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300">Next Month &gt;</button>
            </div>
            
            <RosterWorkflow status={rosterStatus} setStatus={setRosterStatus} />

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
                <main className="xl:col-span-3 space-y-6">
                    <RosterTable
                        employees={employees}
                        shifts={shifts}
                        roster={roster}
                        assignShift={assignShift}
                        currentDate={currentDate}
                        daysInMonth={dateInfo.daysInMonth}
                        weeksInMonth={dateInfo.weeksInMonth}
                        onApplyForWeek={handleApplyForWeek}
                        onApplyForMonth={handleApplyForMonth}
                        onOpenCopyModal={handleOpenCopyModal}
                        approvedLeaves={approvedLeaves}
                        approvedOffsiteDuties={approvedOffsiteDuties}
                    />
                </main>
                <aside className="space-y-6">
                    <EmployeeEditor onAddEmployee={handleAddEmployee} existingEmployeeIds={employees.map(e => e.id)} />
                    {isShiftEditorVisible && (
                        <div className="bg-white shadow-lg rounded-lg p-4">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Add New Shift</h3>
                            <ShiftEditor onAddShift={handleAddShift} existingShiftIds={shifts.map(s => s.id)} />
                        </div>
                    )}
                    {isLegendVisible && (
                        <div className="bg-white shadow-lg rounded-lg p-4">
                            <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Shift Legend</h3>
                            <ShiftLegend shifts={shifts} />
                        </div>
                    )}
                </aside>
            </div>

            <div className="fixed bottom-8 right-8">
                <button
                    onClick={() => setIsAiModalOpen(true)}
                    className="bg-pkv-blue text-white rounded-full p-4 shadow-lg hover:bg-pkv-blue/90 focus:outline-none focus:ring-2 focus:ring-pkv-blue focus:ring-offset-2 transition transform hover:scale-110"
                    title="Generate Roster with AI"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zM12 20c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"></path><path d="M13 11V7h-2v4H7v2h4v4h2v-4h4v-2z"></path><path d="M12.5 13.516 11 15l-1.5-1.484L8 15l-2-2.016 1.516-1.484L6 10l1.484-1.5L6 7l2 1.984L9.5 7.5 11 9l1.5-1.5L14 9.016 12.5 10.5 14 12l-1.5 1.516zm-1-3.032 1-1-1-1-1 1 1 1zm-3 0 1-1-1-1-1 1 1 1zm3 3 1-1-1-1-1 1 1 1zm3-3 1-1-1-1-1 1 1 1z"></path></svg>
                </button>
            </div>

            {isAiModalOpen && (
                <AiRosterGenerator
                    employees={employees}
                    shifts={shifts}
                    daysInMonth={dateInfo.daysInMonth}
                    onClose={() => setIsAiModalOpen(false)}
                    onRosterUpdate={handleRosterUpdate}
                />
            )}
            
            {isCopyModalOpen && sourceEmployeeForCopy && (
                <CopyRosterModal
                    isOpen={isCopyModalOpen}
                    onClose={() => setIsCopyModalOpen(false)}
                    sourceEmployee={sourceEmployeeForCopy}
                    allEmployees={employees}
                    onConfirmCopy={handleConfirmCopy}
                />
            )}
        </div>
    );
};

export default App;
