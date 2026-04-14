export interface Appointment {
  id: string;
  patientName: string;
  date: string;
  time: string;
  type: 'confirme' | 'annule' | 'en-attente';  // Utilisez ces trois valeurs
  reason: string;
  phone: string;
  email?: string;
}

export type AppointmentType = Appointment['type'];

export const typeLabels: Record<AppointmentType, string> = {
  'confirme': 'Confirmé',
  'en-attente': 'En attente',
  'annule': 'Annulé'
};

export const typeBadgeClasses: Record<AppointmentType, string> = {
  'confirme': 'doctor-badge--confirmed',
  'en-attente': 'doctor-badge--pending',
  'annule': 'doctor-badge--cancelled'
};

export const typeColors = {
  confirme: 'doctor-badge--confirmed',
  annule: 'doctor-badge--cancelled',
  'en-attente': 'doctor-badge--pending'
};