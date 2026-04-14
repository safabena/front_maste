import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Appointment } from '../models/appointment.model';

@Component({
  selector: 'app-appointment-dialog',
  standalone:false,
  templateUrl: './appointment-dialog.component.html',
  styleUrls: ['./appointment-dialog.component.scss'],
  
})
export class AppointmentDialogComponent implements OnChanges {
  @Input() open = false;
  @Input() appointment: Appointment | null = null;
  @Output() openChange = new EventEmitter<boolean>();
  @Output() save = new EventEmitter<Omit<Appointment, 'id'> & { id?: string }>();

  appointmentForm: FormGroup;
  isVisible = false;

  constructor(private fb: FormBuilder) {
    this.appointmentForm = this.fb.group({
      patientName: ['', [Validators.required, Validators.minLength(2)]],
      date: ['', Validators.required],
      time: ['', Validators.required],
      type: ['pending', Validators.required],
      reason: ['', [Validators.required, Validators.minLength(3)]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s]{10,}$/)]],
      email: ['', [Validators.email]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['open']) {
      this.isVisible = this.open;
      if (this.isVisible && this.appointment) {
        this.loadAppointmentData();
      } else if (this.isVisible && !this.appointment) {
        this.resetForm();
      }
    }
  }

  loadAppointmentData(): void {
    if (this.appointment) {
      this.appointmentForm.patchValue({
        patientName: this.appointment.patientName,
        date: this.appointment.date,
        time: this.appointment.time,
        type: this.appointment.type,
        reason: this.appointment.reason,
        phone: this.appointment.phone,
        email: this.appointment.email || ''
      });
    }
  }

  resetForm(): void {
    this.appointmentForm.reset({
      patientName: '',
      date: '',
      time: '',
      type: 'pending',
      reason: '',
      phone: '',
      email: ''
    });
  }

  close(): void {
    this.isVisible = false;
    this.openChange.emit(false);
    this.resetForm();
  }

  onSubmit(): void {
    if (this.appointmentForm.valid) {
      const formValue = this.appointmentForm.value;
      const appointmentData = {
        patientName: formValue.patientName,
        date: formValue.date,
        time: formValue.time,
        type: formValue.type,
        reason: formValue.reason,
        phone: formValue.phone,
        email: formValue.email,
        ...(this.appointment?.id && { id: this.appointment.id })
      };
      this.save.emit(appointmentData);
      this.close();
    }
  }

  getTitle(): string {
    return this.appointment ? 'Modifier le rendez-vous' : 'Nouveau rendez-vous';
  }
}