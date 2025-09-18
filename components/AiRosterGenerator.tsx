
import React, { useState } from 'react';
import type { Employee, Roster, Shift } from '../types';
import { generateRoster } from '../services/geminiService';

interface AiRosterGeneratorProps {
  employees: Employee[];
  shifts: Shift[];
  daysInMonth: number;
  onClose: () => void;
  onRosterUpdate: (roster: Roster) => void;
}

const LoadingSpinner = () => (
    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
);


export const AiRosterGenerator: React.FC<AiRosterGeneratorProps> = ({ employees, shifts, daysInMonth, onClose, onRosterUpdate }) => {
  const [prompt, setPrompt] = useState('Ensure each employee gets at least 8 rest days per month. Avoid assigning more than 6 consecutive work days.');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newRoster = await generateRoster(employees, shifts, daysInMonth, prompt);
      onRosterUpdate(newRoster);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl transform transition-all">
        <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800">Generate Roster with AI</h2>
                <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            <p className="text-sm text-gray-500 mt-1">Describe the rules and constraints for the schedule.</p>
        </div>

        <div className="p-6">
            <div className="space-y-4">
                <div>
                    <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-1">
                        Constraints
                    </label>
                    <textarea
                        id="prompt"
                        rows={4}
                        className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="e.g., Ensure nurses have 2 days off after 4 consecutive night shifts."
                    />
                </div>

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
            </div>
        </div>
        
        <div className="px-6 py-4 bg-gray-50 flex justify-end gap-3 rounded-b-lg">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 font-semibold rounded-lg shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-offset-2 transition"
            disabled={isLoading}
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            className="px-4 py-2 w-36 flex justify-center items-center gap-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition disabled:bg-indigo-400"
            disabled={isLoading}
          >
            {isLoading ? <LoadingSpinner /> : 'Generate'}
          </button>
        </div>
      </div>
    </div>
  );
};
