
import React from 'react';
import type { RosterStatus } from '../types';

const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
);

const ArrowRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <line x1="5" y1="12" x2="19" y2="12"></line>
        <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
);

const HourglassIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M5 22h14"></path><path d="M5 2h14"></path>
        <path d="M17 2v3.34a10 10 0 0 1-1.66 5.32L12 14.88l-3.34-4.22A10 10 0 0 1 7 5.34V2"></path>
        <path d="M7 22v-3.34a10 10 0 0 0 1.66-5.32L12 9.12l3.34 4.22A10 10 0 0 0 17 18.66V22"></path>
    </svg>
);

interface RosterWorkflowProps {
  status: RosterStatus;
  setStatus: (status: RosterStatus) => void;
}

const steps = [
    { id: 'Draft', name: 'Prepared by Supervisor' },
    { id: 'Pending Line Manager', name: 'Reviewed by Line Manager' },
    { id: 'Pending HOD', name: 'Approved by HOD' },
    { id: 'Pending HRD', name: 'Finalized by HRD' },
    { id: 'Approved', name: 'Published' }
];

const statusToStepIndex: Record<RosterStatus, number> = {
    'Draft': 0,
    'Pending Line Manager': 1,
    'Pending HOD': 2,
    'Pending HRD': 3,
    'Approved': 4,
};

export const RosterWorkflow: React.FC<RosterWorkflowProps> = ({ status, setStatus }) => {
    const currentStepIndex = statusToStepIndex[status];

    const handleNextStep = () => {
        switch (status) {
            case 'Draft': setStatus('Pending Line Manager'); break;
            case 'Pending Line Manager': setStatus('Pending HOD'); break;
            case 'Pending HOD': setStatus('Pending HRD'); break;
            case 'Pending HRD': setStatus('Approved'); break;
        }
    };

    const getButtonText = () => {
        switch (status) {
            case 'Draft': return 'Submit to Line Manager';
            case 'Pending Line Manager': return 'Approve (Line Manager)';
            case 'Pending HOD': return 'Approve (HOD)';
            case 'Pending HRD': return 'Finalize & Approve (HRD)';
            default: return '';
        }
    };
    
    return (
        <div className="bg-white shadow-lg rounded-lg">
            <div className="p-4">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Roster Approval Workflow</h3>
                        <p className="text-sm text-gray-500">Track the approval status of the current monthly roster.</p>
                    </div>
                     {status !== 'Approved' && (
                        <button 
                            onClick={handleNextStep}
                            className="w-full md:w-auto bg-pkv-blue text-white font-semibold px-4 py-2 rounded-lg shadow-sm hover:bg-pkv-blue/90 focus:outline-none focus:ring-2 focus:ring-pkv-blue focus:ring-offset-2 transition flex items-center justify-center gap-2"
                        >
                           {getButtonText()} <ArrowRightIcon className="w-4 h-4"/>
                        </button>
                     )}
                </div>
                <div className="mt-6">
                    <div className="flex items-center">
                        {steps.map((step, index) => (
                            <React.Fragment key={step.id}>
                                <div className="flex flex-col items-center text-center">
                                    <div 
                                        className={`w-10 h-10 rounded-full flex items-center justify-center border-2
                                            ${index < currentStepIndex ? 'bg-green-500 border-green-500 text-white' : ''}
                                            ${index === currentStepIndex ? 'bg-pkv-blue border-pkv-blue text-white animate-pulse' : ''}
                                            ${index > currentStepIndex ? 'bg-gray-200 border-gray-300 text-gray-500' : ''}
                                        `}
                                    >
                                        {index < currentStepIndex ? <CheckIcon className="w-5 h-5"/> : <HourglassIcon className="w-5 h-5"/>}
                                    </div>
                                    <p className={`mt-2 text-xs font-semibold ${index <= currentStepIndex ? 'text-pkv-blue' : 'text-gray-500'}`}>{step.name}</p>
                                </div>
                                {index < steps.length - 1 && (
                                    <div className={`flex-auto border-t-2 transition-colors duration-500 ease-in-out ${index < currentStepIndex ? 'border-green-500' : 'border-gray-300'}`}></div>
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
