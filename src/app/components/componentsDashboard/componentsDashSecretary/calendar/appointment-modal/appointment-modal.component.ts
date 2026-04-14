import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { Appointment } from '../model/appointment.model';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-appointment-modal',
  standalone:false,
  templateUrl: './appointment-modal.component.html',
  styleUrls: ['./appointment-modal.component.scss']
})
export class AppointmentModalComponent implements OnChanges {
  @Input() appointment: Appointment | null = null;
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();
  @Output() statusChange = new EventEmitter<{ id: string; status: string }>();
  @Output() notesChange = new EventEmitter<{ id: string; notes: string }>();
  @Output() delete = new EventEmitter<string>();

  notesControl = new FormControl('');
  statusControl = new FormControl('');

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['appointment'] && this.appointment) {
      this.notesControl.setValue(this.appointment.notes);
      this.statusControl.setValue(this.appointment.status);
    }
  }

  getStatusBadge(): string {
    const colors: Record<string, string> = {
      upcoming: 'badge-upcoming',
      pending: 'badge-pending',
      completed: 'badge-completed',
      missed: 'badge-missed'
    };
    return colors[this.appointment?.status || ''] || 'badge-default';
  }

  onStatusChange(value: string): void {
    if (this.appointment) {
      this.statusChange.emit({ id: this.appointment.id, status: value });
    }
  }

  onNotesChange(value: string): void {
    if (this.appointment) {
      this.notesChange.emit({ id: this.appointment.id, notes: value });
    }
  }

  onMessage(): void {
    alert(`Sending message to ${this.appointment?.patientName} at ${this.appointment?.patientPhone}`);
  }

  onReschedule(): void {
    alert(`Opening reschedule interface for ${this.appointment?.patientName}'s appointment`);
  }

  onDelete(): void {
    if (confirm(`Are you sure you want to delete ${this.appointment?.patientName}'s appointment?`)) {
      this.delete.emit(this.appointment!.id);
    }
  }

  onClose(): void {
    this.close.emit();
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  }
}