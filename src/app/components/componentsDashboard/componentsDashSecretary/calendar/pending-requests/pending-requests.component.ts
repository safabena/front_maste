import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment } from '../model/appointment.model';

@Component({
  selector: 'app-pending-requests',
  standalone:false,
  templateUrl: './pending-requests.component.html',
  styleUrls: ['./pending-requests.component.scss']
})
export class PendingRequestsComponent {
  @Input() appointments: Appointment[] = [];
  @Output() appointmentClick = new EventEmitter<Appointment>();
  @Output() approve = new EventEmitter<string>();
  @Output() reject = new EventEmitter<string>();

  get pendingAppointments(): Appointment[] {
    return this.appointments.filter(apt => apt.status === 'pending');
  }

  onApprove(id: string, event: Event): void {
    event.stopPropagation();
    this.approve.emit(id);
  }

  onReject(id: string, event: Event): void {
    event.stopPropagation();
    this.reject.emit(id);
  }

  onAppointmentClick(appointment: Appointment): void {
    this.appointmentClick.emit(appointment);
  }
}