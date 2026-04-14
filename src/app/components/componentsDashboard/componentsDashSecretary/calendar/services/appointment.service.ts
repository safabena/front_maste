import { Injectable } from '@angular/core';
import { Appointment } from '../model/appointment.model';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private appointmentsSubject = new BehaviorSubject<Appointment[]>(this.getMockAppointments());
  appointments$ = this.appointmentsSubject.asObservable();

  private getMockAppointments(): Appointment[] {
    return [
      // Monday, January 27, 2025
      {
        id: 'mon1',
        patientName: 'John Smith',
        patientPhone: '+1 234 567 8901',
        patientEmail: 'john.smith@email.com',
        time: '9:00 AM',
        duration: 60,
        treatment: 'General Dentistry',
        status: 'upcoming',
        staffMember: 'Dr. Smith',
        notes: 'Routine cleaning and examination. Patient prefers morning appointments.',
        date: '2025-01-27'
      },
      {
        id: 'mon2',
        patientName: 'Sarah Johnson',
        patientPhone: '+1 234 567 8901',
        patientEmail: 'sarah.johnson@email.com',
        time: '10:00 AM',
        duration: 90,
        treatment: 'Root Canal',
        status: 'pending',
        staffMember: 'Dr. Smith',
        notes: 'Follow-up appointment needed. Patient has been experiencing pain.',
        date: '2025-01-27'
      },
      {
        id: 'tue1',
        patientName: 'Shelly J.',
        patientPhone: '+1 234 567 8901',
        patientEmail: 'shelly.jackson@email.com',
        time: '11:00 AM',
        duration: 60,
        treatment: 'General Dentistry',
        status: 'completed',
        staffMember: 'Dr. Smith',
        notes: 'Routine cleaning and examination completed.',
        date: '2025-01-28'
      },
      {
        id: 'tue2',
        patientName: 'Emily Davis',
        patientPhone: '+1 234 567 8901',
        patientEmail: 'emily.davis@email.com',
        time: '2:00 PM',
        duration: 30,
        treatment: 'Teeth Whitening',
        status: 'missed',
        staffMember: 'Dr. Johnson',
        notes: 'Patient did not show up for scheduled whitening appointment',
        date: '2025-01-28'
      },
      {
        id: 'wed1',
        patientName: 'Marcus Chen',
        patientPhone: '+1 234 567 8901',
        patientEmail: 'marcus.chen@email.com',
        time: '9:00 AM',
        duration: 90,
        treatment: 'Root Canal',
        status: 'upcoming',
        staffMember: 'Dr. Smith',
        notes: 'Second session for root canal treatment on tooth #14',
        date: '2025-01-29'
      },
      {
        id: 'thu1',
        patientName: 'Michael Brown',
        patientPhone: '(555) 345-6789',
        patientEmail: 'mike.brown@email.com',
        time: '2:00 PM',
        duration: 45,
        treatment: 'Dental Examination',
        status: 'completed',
        staffMember: 'Hygienist A',
        notes: 'Regular checkup completed successfully',
        date: '2025-01-30'
      },
      {
        id: 'fri1',
        patientName: 'Robert Wilson',
        patientPhone: '(555) 567-8901',
        patientEmail: 'rob.wilson@email.com',
        time: '11:00 AM',
        duration: 75,
        treatment: 'Cavity Filling',
        status: 'upcoming',
        staffMember: 'Dr. Smith',
        notes: 'Two cavities to be filled',
        date: '2025-01-31'
      }
    ];
  }

  getAppointments(): Observable<Appointment[]> {
    return this.appointments$;
  }

  updateAppointmentStatus(id: string, newStatus: Appointment['status']): void {
    const current = this.appointmentsSubject.value;
    const updated = current.map(apt => 
      apt.id === id ? { ...apt, status: newStatus } : apt
    );
    this.appointmentsSubject.next(updated);
  }

  updateAppointmentNotes(id: string, newNotes: string): void {
    const current = this.appointmentsSubject.value;
    const updated = current.map(apt => 
      apt.id === id ? { ...apt, notes: newNotes } : apt
    );
    this.appointmentsSubject.next(updated);
  }

  deleteAppointment(id: string): void {
    const current = this.appointmentsSubject.value;
    const updated = current.filter(apt => apt.id !== id);
    this.appointmentsSubject.next(updated);
  }

  addAppointment(appointment: Appointment): void {
    const current = this.appointmentsSubject.value;
    this.appointmentsSubject.next([...current, appointment]);
  }
}