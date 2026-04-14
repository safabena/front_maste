import { Component, Input, Output, EventEmitter } from '@angular/core';

export type ViewType = 'calendar' | 'pending' | 'list';

@Component({
  selector: 'app-top-bar',
  standalone: false,
  templateUrl: './top-bar.component.html',
  styleUrls: ['./top-bar.component.scss']
})
export class TopBarComponent {
  @Input() currentView: ViewType = 'calendar';
  @Input() selectedStaff = 'all';
  @Input() selectedStatus = 'all';
  @Output() viewChange = new EventEmitter<ViewType>();
  @Output() staffChange = new EventEmitter<string>();
  @Output() statusChange = new EventEmitter<string>();
  @Output() newAppointment = new EventEmitter<void>();

  staffOptions = [
    { value: 'all', label: 'All Staff' },
    { value: 'dr-smith', label: 'Dr. Smith' },
    { value: 'hygienist-a', label: 'Hygienist A' },
    { value: 'dr-johnson', label: 'Dr. Johnson' }
  ];

  statusOptions = [
    { value: 'all', label: 'All', color: 'status-all' },
    { value: 'upcoming', label: 'Upcoming', color: 'status-upcoming' },
    { value: 'pending', label: 'Pending', color: 'status-pending' },
    { value: 'completed', label: 'Completed', color: 'status-completed' },
    { value: 'missed', label: 'Missed', color: 'status-missed' }
  ];

  onViewChange(view: ViewType): void {
    this.viewChange.emit(view);
  }

  onStaffChange(value: string): void {
    this.staffChange.emit(value);
  }

  onStatusChange(value: string): void {
    this.statusChange.emit(value);
  }

  onNewAppointment(): void {
    this.newAppointment.emit();
  }
}