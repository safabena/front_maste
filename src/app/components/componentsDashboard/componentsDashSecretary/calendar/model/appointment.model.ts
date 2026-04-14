export interface Appointment {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  time: string;
  duration: number;
  treatment: string;
  status: 'upcoming' | 'pending' | 'completed' | 'missed';
  staffMember: string;
  notes: string;
  date: string;
}