export type UserRole = 'principal' | 'hod' | 'staff' | 'student' | 'parent';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: string;
  studentId?: string; // For parents
}

export interface Student {
  id: string;
  name: string;
  rollNo: string;
  email: string;
  phone: string;
  department: string;
  semester: number;
  section: string;
  photo?: string;
  guardianInfo: {
    name: string;
    phone: string;
    email: string;
    relationship: string;
  };
  residenceInfo: {
    type: 'hostel' | 'pg' | 'van' | 'home';
    address: string;
    contactNumber?: string;
  };
  marks: {
    subject: string;
    cat1: number;
    cat2: number;
    assignment: number;
    attendance: number;
    internal: number;
    semester: number;
  }[];
  achievements: {
    id: string;
    title: string;
    description: string;
    date: string;
    category: string;
    certificate?: string;
  }[];
  arrears: string[];
}

export interface Department {
  id: string;
  name: string;
  code: string;
  hodName: string;
  hodEmail: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  department: string;
  semester: number;
  credits: number;
}

export interface MarkingScheme {
  cat1Weight: number;
  cat2Weight: number;
  assignmentWeight: number;
  attendanceWeight: number;
  passingMarks: number;
}