
export enum UserRole {
  ADMIN = 'ADMIN',
  TEACHER = 'TEACHER',
  STUDENT = 'STUDENT',
  PARENT = 'PARENT'
}

export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  LATE = 'LATE',
  ABSENT = 'ABSENT',
  EXCUSED = 'EXCUSED'
}

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  PENDING = 'PENDING',
  SUSPENDED = 'SUSPENDED'
}

export interface User {
  id: string;
  systemId: string; // Unique Student ID, Employee ID, etc.
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  status: AccountStatus;
  
  // Role Specific Metadata
  courseIds?: string[]; 
  linkedStudentIds?: string[];
  department?: string;   // For Teachers
  yearLevel?: string;    // For Students
  relationship?: string; // For Parents (Father, Mother, etc.)
}

export interface Course {
  id: string;
  name: string;
  code: string;
  studentIds: string[];
  teacherId: string;
}

export interface AttendanceRecord {
  id: string;
  courseId: string;
  studentId: string;
  date: string;
  status: AttendanceStatus;
  updatedBy: string;
}

export interface StaffInvite {
  id: string;
  code: string;
  role: UserRole.ADMIN | UserRole.TEACHER;
  isUsed: boolean;
  createdAt: string;
}

export interface AppSettings {
  institutionName: string;
}

export interface AppState {
  currentUser: User | null;
  users: User[];
  courses: Course[];
  attendance: AttendanceRecord[];
  settings: AppSettings;
  staffInvites: StaffInvite[];
}
