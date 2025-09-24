import { Student, Department, Subject, User, MarkingScheme } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar',
    email: 'principal@college.edu',
    role: 'principal'
  },
  {
    id: '2',
    name: 'Prof. Priya Sharma',
    email: 'hod.cse@college.edu',
    role: 'hod',
    department: 'Computer Science'
  },
  {
    id: '3',
    name: 'Dr. Arun Patel',
    email: 'arun.patel@college.edu',
    role: 'staff',
    department: 'Computer Science'
  },
  {
    id: '4',
    name: 'Rahul Verma',
    email: 'rahul.verma@student.edu',
    role: 'student'
  },
  {
    id: '5',
    name: 'Suresh Verma',
    email: 'suresh.verma@gmail.com',
    role: 'parent',
    studentId: 'STU001'
  }
];

export const mockDepartments: Department[] = [
  {
    id: '1',
    name: 'Computer Science and Engineering',
    code: 'CSE',
    hodName: 'Prof. Priya Sharma',
    hodEmail: 'hod.cse@college.edu'
  },
  {
    id: '2',
    name: 'Electronics and Communication',
    code: 'ECE',
    hodName: 'Dr. Ramesh Kumar',
    hodEmail: 'hod.ece@college.edu'
  },
  {
    id: '3',
    name: 'Mechanical Engineering',
    code: 'MECH',
    hodName: 'Prof. Anjali Singh',
    hodEmail: 'hod.mech@college.edu'
  }
];

export const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Data Structures and Algorithms',
    code: 'CS301',
    department: 'Computer Science',
    semester: 3,
    credits: 4
  },
  {
    id: '2',
    name: 'Database Management Systems',
    code: 'CS302',
    department: 'Computer Science',
    semester: 3,
    credits: 3
  },
  {
    id: '3',
    name: 'Computer Networks',
    code: 'CS303',
    department: 'Computer Science',
    semester: 3,
    credits: 3
  }
];

export const mockStudents: Student[] = [
  {
    id: 'STU001',
    name: 'Rahul Verma',
    rollNo: '21CSE001',
    email: 'rahul.verma@student.edu',
    phone: '+91 9876543210',
    department: 'Computer Science',
    semester: 3,
    section: 'A',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    guardianInfo: {
      name: 'Suresh Verma',
      phone: '+91 9876543211',
      email: 'suresh.verma@gmail.com',
      relationship: 'Father'
    },
    residenceInfo: {
      type: 'hostel',
      address: 'Room 245, Block A, College Hostel',
      contactNumber: '+91 9876543212'
    },
    marks: [
      {
        subject: 'Data Structures and Algorithms',
        cat1: 18,
        cat2: 16,
        assignment: 19,
        attendance: 85,
        internal: 17,
        semester: 3
      },
      {
        subject: 'Database Management Systems',
        cat1: 17,
        cat2: 19,
        assignment: 18,
        attendance: 92,
        internal: 18,
        semester: 3
      },
      {
        subject: 'Computer Networks',
        cat1: 15,
        cat2: 17,
        assignment: 16,
        attendance: 78,
        internal: 16,
        semester: 3
      }
    ],
    achievements: [
      {
        id: '1',
        title: 'Best Coder Award',
        description: 'Won first place in college coding competition',
        date: '2024-03-15',
        category: 'Academic',
        certificate: 'cert_001.pdf'
      },
      {
        id: '2',
        title: 'Hackathon Winner',
        description: 'Winner of Inter-College Hackathon 2024',
        date: '2024-02-20',
        category: 'Competition'
      }
    ],
    arrears: []
  },
  {
    id: 'STU002',
    name: 'Priya Singh',
    rollNo: '21CSE002',
    email: 'priya.singh@student.edu',
    phone: '+91 9876543213',
    department: 'Computer Science',
    semester: 3,
    section: 'A',
    photo: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    guardianInfo: {
      name: 'Rajesh Singh',
      phone: '+91 9876543214',
      email: 'rajesh.singh@gmail.com',
      relationship: 'Father'
    },
    residenceInfo: {
      type: 'pg',
      address: 'Lakshmi PG, Near College Gate',
      contactNumber: '+91 9876543215'
    },
    marks: [
      {
        subject: 'Data Structures and Algorithms',
        cat1: 19,
        cat2: 18,
        assignment: 20,
        attendance: 95,
        internal: 19,
        semester: 3
      },
      {
        subject: 'Database Management Systems',
        cat1: 20,
        cat2: 19,
        assignment: 19,
        attendance: 88,
        internal: 19,
        semester: 3
      },
      {
        subject: 'Computer Networks',
        cat1: 17,
        cat2: 18,
        assignment: 17,
        attendance: 82,
        internal: 17,
        semester: 3
      }
    ],
    achievements: [
      {
        id: '1',
        title: 'Academic Excellence',
        description: 'Maintained CGPA above 9.0 for 2 consecutive semesters',
        date: '2024-01-15',
        category: 'Academic'
      }
    ],
    arrears: []
  },
  {
    id: 'STU003',
    name: 'Amit Kumar',
    rollNo: '21CSE003',
    email: 'amit.kumar@student.edu',
    phone: '+91 9876543216',
    department: 'Computer Science',
    semester: 3,
    section: 'B',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    guardianInfo: {
      name: 'Sunita Kumar',
      phone: '+91 9876543217',
      email: 'sunita.kumar@gmail.com',
      relationship: 'Mother'
    },
    residenceInfo: {
      type: 'van',
      address: 'Route 5, College Van Service',
      contactNumber: '+91 9876543218'
    },
    marks: [
      {
        subject: 'Data Structures and Algorithms',
        cat1: 12,
        cat2: 14,
        assignment: 13,
        attendance: 65,
        internal: 13,
        semester: 3
      },
      {
        subject: 'Database Management Systems',
        cat1: 15,
        cat2: 13,
        assignment: 14,
        attendance: 70,
        internal: 14,
        semester: 3
      },
      {
        subject: 'Computer Networks',
        cat1: 11,
        cat2: 12,
        assignment: 12,
        attendance: 60,
        internal: 12,
        semester: 3
      }
    ],
    achievements: [],
    arrears: ['Mathematics-II', 'Physics-I']
  }
];

export const defaultMarkingScheme: MarkingScheme = {
  cat1Weight: 25,
  cat2Weight: 25,
  assignmentWeight: 20,
  attendanceWeight: 10,
  passingMarks: 40
};