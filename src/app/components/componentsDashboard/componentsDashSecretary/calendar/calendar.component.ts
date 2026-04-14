import { Component, OnInit } from '@angular/core';
import { Appointment } from './model/appointment.model';
import { AppointmentService } from './services/appointment.service';

export type ViewType = 'calendar' | 'pending' | 'list';

@Component({
  selector: 'app-calendar',
  standalone: false,
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss']
})
export class CalendarComponent implements OnInit {
  currentView: ViewType = 'calendar';
  selectedStaff = 'all';
  selectedStatus = 'all';
  currentWeek = new Date('2025-01-27');
  selectedAppointment: Appointment | null = null;
  isModalOpen = false;
  appointments: Appointment[] = [];

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.appointmentService.appointments$.subscribe(appointments => {
      this.appointments = appointments;
    });
  }

  get filteredAppointments(): Appointment[] {
    return this.appointments.filter(appointment => {
      const staffMatch = this.selectedStaff === 'all' || 
        appointment.staffMember.toLowerCase().includes(this.selectedStaff.replace('-', ' '));
      const statusMatch = this.selectedStatus === 'all' || appointment.status === this.selectedStatus;
      return staffMatch && statusMatch;
    });
  }

  // View change handler
  onViewChange(view: ViewType): void {
    this.currentView = view;
  }

  // Staff change handler
  onStaffChange(staff: string): void {
    this.selectedStaff = staff;
  }

  // Status filter change handler
  onStatusFilterChange(status: string): void {
    this.selectedStatus = status;
  }

  // Week change handler
  onWeekChange(date: Date): void {
    this.currentWeek = date;
  }

  // Appointment click handler
  onAppointmentClick(appointment: Appointment): void {
    this.selectedAppointment = appointment;
    this.isModalOpen = true;
  }

  // Status change handler for modal
  onStatusChange(appointmentId: string, newStatus: string): void {
    this.appointmentService.updateAppointmentStatus(appointmentId, newStatus as Appointment['status']);
    if (this.selectedAppointment && this.selectedAppointment.id === appointmentId) {
      this.selectedAppointment = { ...this.selectedAppointment, status: newStatus as Appointment['status'] };
    }
  }

  // Notes change handler
  onNotesChange(appointmentId: string, newNotes: string): void {
    this.appointmentService.updateAppointmentNotes(appointmentId, newNotes);
  }

  // Delete appointment handler
  onDeleteAppointment(appointmentId: string): void {
    this.appointmentService.deleteAppointment(appointmentId);
    this.isModalOpen = false;
    this.selectedAppointment = null;
  }

  // Approve request handler
  onApproveRequest(appointmentId: string): void {
    this.appointmentService.updateAppointmentStatus(appointmentId, 'upcoming');
  }

  // Reject request handler
  onRejectRequest(appointmentId: string): void {
    this.appointmentService.deleteAppointment(appointmentId);
  }

  // New appointment handler
  onNewAppointment(): void {
    alert('New appointment functionality would be implemented here');
  }

  // Close modal handler
  closeModal(): void {
    this.isModalOpen = false;
    this.selectedAppointment = null;
  }
}