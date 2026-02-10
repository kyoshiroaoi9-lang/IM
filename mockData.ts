
import { User, UserRole, Course, AttendanceRecord, AttendanceStatus, AccountStatus, AppSettings, StaffInvite } from './types';

export const initialSettings: AppSettings = {
  institutionName: "BSCS Department"
};

export const initialInvites: StaffInvite[] = [
  { id: 'inv-1', code: 'TCH-BSCS-2024', role: UserRole.TEACHER, isUsed: false, createdAt: new Date().toISOString() },
  { id: 'inv-2', code: 'ADM-BSCS-ADMIN', role: UserRole.ADMIN, isUsed: false, createdAt: new Date().toISOString() },
];

export const initialUsers: User[] = [
  { 
    id: 'u1', 
    systemId: 'ADM-001',
    name: 'BSCS Admin', 
    email: 'admin@school.com', 
    password: 'password123',
    role: UserRole.ADMIN,
    status: AccountStatus.ACTIVE
  },
  { 
    id: 'u2', 
    systemId: 'TCH-101',
    name: 'Dr. Smith', 
    email: 'teacher@school.com', 
    password: 'password123',
    role: UserRole.TEACHER, 
    courseIds: ['c1'],
    status: AccountStatus.ACTIVE,
    department: 'Computer Science'
  },
  { 
    id: 'u4', 
    systemId: 'STU-501',
    name: 'Alice Johnson', 
    email: 'alice@student.com', 
    password: 'password123',
    role: UserRole.STUDENT,
    status: AccountStatus.ACTIVE,
    yearLevel: '3rd Year'
  },
  { 
    id: 'u5', 
    systemId: 'STU-502',
    name: 'Bob Wilson', 
    email: 'bob@student.com', 
    password: 'password123',
    role: UserRole.STUDENT,
    status: AccountStatus.ACTIVE,
    yearLevel: '2nd Year'
  },
  { 
    id: 'u6', 
    systemId: 'PAR-901',
    name: 'Mr. Wilson', 
    email: 'parent@school.com', 
    password: 'password123',
    role: UserRole.PARENT, 
    linkedStudentIds: ['u5'],
    status: AccountStatus.ACTIVE,
    relationship: 'Father'
  },
];

export const initialCourses: Course[] = [
  { id: 'c1', name: 'Advanced React', code: 'CS301', studentIds: ['u4', 'u5'], teacherId: 'u2' },
  { id: 'c2', name: 'Database Systems', code: 'CS202', studentIds: ['u4'], teacherId: 'u2' },
];

export const initialAttendance: AttendanceRecord[] = [
  { id: 'a1', courseId: 'c1', studentId: 'u4', date: '2024-05-15', status: AttendanceStatus.PRESENT, updatedBy: 'u2' },
];