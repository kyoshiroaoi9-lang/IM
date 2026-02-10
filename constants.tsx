
import React from 'react';
import { AttendanceStatus } from './types';

export const STATUS_CONFIG = {
  [AttendanceStatus.PRESENT]: {
    color: 'bg-green-100 text-green-800 border-green-200',
    dot: 'bg-green-500',
    label: 'Present',
    icon: '🟢'
  },
  [AttendanceStatus.LATE]: {
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    dot: 'bg-yellow-500',
    label: 'Late',
    icon: '🟡'
  },
  [AttendanceStatus.ABSENT]: {
    color: 'bg-red-100 text-red-800 border-red-200',
    dot: 'bg-red-500',
    label: 'Absent',
    icon: '🔴'
  },
  [AttendanceStatus.EXCUSED]: {
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    dot: 'bg-blue-500',
    label: 'Excused',
    icon: '🔵'
  }
};
