
import { User } from '../types';

export const MOCK_USERS: User[] = [
  {
    role: 'Doctor',
    email: 'dr.gupta@clinicox.health',
    password: 'password123',
    name: 'Dr. Anjali Gupta'
  },
  {
    role: 'Researcher',
    email: 'researcher@clinicox.health',
    password: 'password123',
    name: 'Dr. Robert Chen'
  },
  {
    role: 'Patient',
    email: 'rajiv@gmail.com',
    password: 'password123',
    name: 'Rajiv Kumar'
  },
  {
    role: 'Admin',
    email: 'admin@clinicox.health',
    password: 'admin',
    name: 'System Administrator'
  }
];

export const authenticateUser = (email: string, pass: string): User | null => {
  // Simple case-insensitive email match, case-sensitive password
  const user = MOCK_USERS.find(
    u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass
  );
  return user || null;
};
