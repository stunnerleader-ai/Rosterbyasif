
export interface Employee {
  id: string;
  name: string;
  designation: string;
  department: string;
  section: string;
  joined: string;
  status: 'Active' | 'Inactive';
}

export interface Shift {
  id: string;
  name: string;
  duration: number;
  color: string;
  textColor: string;
}

export type Roster = Record<string, Record<number, string>>;

export type RosterStatus =
  | 'Draft'
  | 'Pending Line Manager'
  | 'Pending HOD'
  | 'Pending HRD'
  | 'Approved';
