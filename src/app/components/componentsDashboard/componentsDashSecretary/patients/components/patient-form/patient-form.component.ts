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
  selector: 'app-patient-form',
  standalone: false,
  templateUrl: './patient-form.component.html',
  styleUrls: ['./patient-form.component.scss']
})
export class PatientFormComponent {

  @Input() initialData?: Patient;

  @Output() submitForm = new EventEmitter<Omit<Patient, 'id'>>();
  @Output() cancel = new EventEmitter<void>();

  formData: Omit<Patient, 'id'> = {
    name: '',
    age: 0,
    phone: '',
    chronicDisease: '',
    lastVisit: '',
    nextAppointment: '',
    risk: 'Low',
    bloodType: '',
  };

  ngOnInit() {
    if (this.initialData) {
      this.formData = { ...this.initialData };
    }
  }

  onSubmit() {
    this.submitForm.emit(this.formData);
  }

  onCancel() {
    this.cancel.emit();
  }
}