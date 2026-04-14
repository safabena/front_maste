import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment } from '../model/appointment.model';

@Component({
  selector: 'app-appointment-card',
  standalone:false,
  templateUrl: './appointment-card.component.html',
  styleUrls: ['./appointment-card.component.scss']
})
export class AppointmentCardComponent {
  @Input() appointment!: Appointment;
  @Output() click = new EventEmitter<Appointment>();

  getStatusColor(): string {
    switch (this.appointment.status) {
      case 'upcoming': return 'upcoming';
      case 'pending': return 'pending';
      case 'completed': return 'completed';
      case 'missed': return 'missed';
      default: return 'default';
    }
  }

  getStatusDot(): string {
    switch (this.appointment.status) {
      case 'upcoming': return 'dot-upcoming';
      case 'pending': return 'dot-pending';
      case 'completed': return 'dot-completed';
      case 'missed': return 'dot-missed';
      default: return 'dot-default';
    }
  }

  onClick(): void {
    this.click.emit(this.appointment);
  }
}