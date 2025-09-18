
import React, { useState } from 'react';
import type { Employee } from '../types';

interface EmployeeEditorProps {
  onAddEmployee: (employee: Employee) => void;
  existingEmployeeIds: string[];
}

export const EmployeeEditor: React.FC<EmployeeEditorProps> = ({ onAddEmployee, existingEmployeeIds }) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [designation, setDesignation] = useState('');
  const [department, setDepartment] = useState('');
  const [section, setSection] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!id || !name || !designation || !department) {
      setError('ID, Name, Designation, and Department are required.');
      return;
    }

    if (existingEmployeeIds.includes(id)) {
      setError(`Employee ID "${id}" already exists.`);
      return;
    }

    const newEmployee: Employee = {
      id,
      name,
      designation,
      department,
      section,
      joined: new Date().toISOString().split('T')[0],
      status: 'Active',
    };

    onAddEmployee(newEmployee);

    // Reset form
    setId('');
    setName('');
    setDesignation('');
    setDepartment('');
    setSection('');
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 h-full">
      <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Add New Employee</h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="employee-id" className="block text-sm font-medium text-gray-700">Employee ID</label>
          <input
            type="text"
            id="employee-id"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., PKLI-HR-01-0001"
            aria-describedby="id-error"
          />
        </div>
        <div>
          <label htmlFor="employee-name" className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            type="text"
            id="employee-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., John Doe"
            aria-describedby="name-error"
          />
        </div>
        <div>
          <label htmlFor="employee-designation" className="block text-sm font-medium text-gray-700">Designation</label>
          <input
            type="text"
            id="employee-designation"
            value={designation}
            onChange={(e) => setDesignation(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Senior Nurse"
            aria-describedby="designation-error"
          />
        </div>
        <div>
          <label htmlFor="employee-department" className="block text-sm font-medium text-gray-700">Department</label>
          <input
            type="text"
            id="employee-department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Human Resource"
            aria-describedby="department-error"
          />
        </div>
        <div>
          <label htmlFor="employee-section" className="block text-sm font-medium text-gray-700">Section (Optional)</label>
          <input
            type="text"
            id="employee-section"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
            placeholder="e.g., Operations"
            aria-describedby="section-error"
          />
        </div>
        {error && <p id="form-error" className="text-sm text-red-600" role="alert">{error}</p>}
        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
          Add Employee
        </button>
      </form>
    </div>
  );
};
