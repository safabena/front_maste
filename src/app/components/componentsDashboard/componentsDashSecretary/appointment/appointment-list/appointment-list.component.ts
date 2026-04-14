import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment, typeColors, typeLabels } from '../models/appointment.model';

@Component({
  selector: 'app-appointment-list',
  standalone:false,
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.scss']
})
export class AppointmentListComponent {
  @Input() appointments: Appointment[] = [];
  @Output() edit = new EventEmitter<Appointment>();
  @Output() delete = new EventEmitter<string>();

  getTypeColor(type: string): string {
    return typeColors[type as keyof typeof typeColors] || 'doctor-badge--pending';
  }

  getTypeLabel(type: string): string {
    return typeLabels[type as keyof typeof typeLabels] || type;
  }
}