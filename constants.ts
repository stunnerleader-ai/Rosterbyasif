
import type { Employee, Shift } from './types';

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: 'PKLI-HR-01-0001',
    name: 'Dr. Emily Carter',
    designation: 'Senior Physician',
    department: 'Internal Medicine',
    section: 'Cardiology',
    joined: '2020-05-15',
    status: 'Active',
  },
  {
    id: 'PKLI-HR-01-0002',
    name: 'Michael Chen',
    designation: 'Registered Nurse',
    department: 'Emergency Services',
    section: 'Trauma Care',
    joined: '2021-08-22',
    status: 'Active',
  },
  {
    id: 'PKLI-HR-01-0003',
    name: 'Jessica Taylor',
    designation: 'Pharmacist',
    department: 'Pharmacy',
    section: 'Inpatient',
    joined: '2019-11-10',
    status: 'Active',
  },
  {
    id: 'PKLI-HR-01-0004',
    name: 'David Rodriguez',
    designation: 'Lab Technician',
    department: 'Laboratory Services',
    section: 'Microbiology',
    joined: '2022-02-28',
    status: 'Active',
  },
];

export const INITIAL_SHIFTS: Shift[] = [
  {
    id: 'D1',
    name: 'Day Shift (8 Hours)',
    duration: 8,
    color: 'bg-blue-100',
    textColor: 'text-blue-800',
  },
  {
    id: 'D2',
    name: 'Day Shift (12 Hours)',
    duration: 12,
    color: 'bg-sky-100',
    textColor: 'text-sky-800',
  },
  {
    id: 'N',
    name: 'Night Shift (12 Hours)',
    duration: 12,
    color: 'bg-indigo-200',
    textColor: 'text-indigo-800',
  },
  {
    id: 'R',
    name: 'Rest Day',
    duration: 0,
    color: 'bg-gray-200',
    textColor: 'text-gray-800',
  },
  {
    id: 'L',
    name: 'Leave',
    duration: 0,
    color: 'bg-green-100',
    textColor: 'text-green-800',
  },
   {
    id: 'OD',
    name: 'Offsite Duty',
    duration: 8,
    color: 'bg-yellow-100',
    textColor: 'text-yellow-800',
  },
];
