import { Component, EventEmitter, Input, Output } from '@angular/core';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface Patient {
  id?: string;
  name: string;
  age: number;
  phone: string;
  chronicDisease: string;
  lastVisit: string;
  nextAppointment: string;
  risk: RiskLevel;
  bloodType: string;
}

@Component({
  selector: 'app-patient-details',
  standalone: false,
  templateUrl: './patient-details.component.html',
  styleUrls: ['./patient-details.component.scss']
})
export class PatientDetailsComponent {

  @Input() patient!: Patient;

  @Output() close = new EventEmitter<void>();
  @Output() edit = new EventEmitter<void>();

  getRiskClass(risk: string) {
    switch (risk) {
      case 'Low':
        return 'badge-secondary';
      case 'Medium':
        return 'badge-default';
      case 'High':
        return 'badge-danger';
      default:
        return 'badge-default';
    }
  }

  formatDate(date: string): string {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  onClose() {
    this.close.emit();
  }

  onEdit() {
    this.edit.emit();
  }
}