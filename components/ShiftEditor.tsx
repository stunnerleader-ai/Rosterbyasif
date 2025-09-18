
import React, { useState } from 'react';
import type { Shift } from '../types';

interface ShiftEditorProps {
  onAddShift: (shift: Shift) => void;
  existingShiftIds: string[];
}

// Color palette for new shifts
const COLOR_PALETTE = [
  { color: 'bg-cyan-100', textColor: 'text-cyan-800' },
  { color: 'bg-sky-100', textColor: 'text-sky-800' },
  { color: 'bg-violet-100', textColor: 'text-violet-800' },
  { color: 'bg-fuchsia-100', textColor: 'text-fuchsia-800' },
  { color: 'bg-rose-100', textColor: 'text-rose-800' },
  { color: 'bg-orange-100', textColor: 'text-orange-800' },
];

export const ShiftEditor: React.FC<ShiftEditorProps> = ({ onAddShift, existingShiftIds }) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [duration, setDuration] = useState(8);
  const [selectedColor, setSelectedColor] = useState(COLOR_PALETTE[0]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!id || !name || duration === null) {
      setError('All fields are required.');
      return;
    }

    const upperCaseId = id.toUpperCase();
    if (existingShiftIds.includes(upperCaseId)) {
      setError(`Shift ID "${upperCaseId}" already exists.`);
      return;
    }

    const newShift: Shift = {
      id: upperCaseId,
      name,
      duration: Number(duration),
      color: selectedColor.color,
      textColor: selectedColor.textColor,
    };

    onAddShift(newShift);

    // Reset form
    setId('');
    setName('');
    setDuration(8);
    setSelectedColor(COLOR_PALETTE[0]);
  };

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-0 md:flex md:flex-wrap md:items-end md:gap-4">
        <div className="flex-grow" style={{minWidth: '80px'}}>
          <label htmlFor="shift-id" className="block text-sm font-medium text-gray-700">Shift ID</label>
          <input
            type="text"
            id="shift-id"
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:outline-none focus:ring-1 focus:ring-pkv-blue"
            placeholder="e.g., D1"
            maxLength={4}
            aria-describedby="id-error"
          />
        </div>
        <div className="flex-grow" style={{minWidth: '150px'}}>
          <label htmlFor="shift-name" className="block text-sm font-medium text-gray-700">Shift Name</label>
          <input
            type="text"
            id="shift-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:outline-none focus:ring-1 focus:ring-pkv-blue"
            placeholder="e.g., Day Shift (10 Hours)"
            aria-describedby="name-error"
          />
        </div>
        <div className="flex-grow" style={{minWidth: '100px'}}>
          <label htmlFor="shift-duration" className="block text-sm font-medium text-gray-700">Duration (hours)</label>
          <input
            type="number"
            id="shift-duration"
            value={duration}
            onChange={(e) => setDuration(parseFloat(e.target.value))}
            className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md shadow-sm sm:text-sm focus:outline-none focus:ring-1 focus:ring-pkv-blue"
            step="0.5"
            min="0"
            aria-describedby="duration-error"
          />
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700">Color</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {COLOR_PALETTE.map((c, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setSelectedColor(c)}
                className={`w-8 h-8 rounded-full ${c.color} cursor-pointer ring-2 ring-offset-2 transition-all ${selectedColor.color === c.color ? 'ring-pkv-blue' : 'ring-transparent'}`}
                aria-label={`Select color ${c.color}`}
              />
            ))}
          </div>
        </div>
        <div className="w-full md:w-auto">
          <button type="submit" className="w-full justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-pkv-blue hover:bg-pkv-blue/90">
            Add Shift
          </button>
        </div>
      </form>
      {error && <p id="form-error" className="text-sm text-red-600 mt-2" role="alert">{error}</p>}
    </>
  );
};
