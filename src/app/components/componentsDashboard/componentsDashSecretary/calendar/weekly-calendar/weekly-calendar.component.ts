import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Appointment } from '../model/appointment.model';

@Component({
  selector: 'app-weekly-calendar',
  standalone:false,
  templateUrl: './weekly-calendar.component.html',
  styleUrls: ['./weekly-calendar.component.scss']
})
export class WeeklyCalendarComponent {
  @Input() appointments: Appointment[] = [];
  @Input() currentWeek!: Date;
  @Output() appointmentClick = new EventEmitter<Appointment>();
  @Output() weekChange = new EventEmitter<Date>();

  timeSlots = [
    '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM',
    '6:00 PM', '7:00 PM', '8:00 PM'
  ];

  weekDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  get weekStart(): Date {
    const d = new Date(this.currentWeek);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    return new Date(d.setDate(diff));
  }

  get weekDates(): Date[] {
    const start = this.weekStart;
    return Array.from({ length: 7 }, (_, i) => {
      const date = new Date(start);
      date.setDate(start.getDate() + i);
      return date;
    });
  }

  formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  getAppointmentsForDateAndTime(date: Date, timeSlot: string): Appointment[] {
    const dateStr = this.formatDate(date);
    const hour = timeSlot.split(':')[0];
    return this.appointments.filter(apt => 
      apt.date === dateStr && apt.time.includes(hour)
    );
  }

  navigateWeek(direction: 'prev' | 'next'): void {
    const newDate = new Date(this.currentWeek);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    this.weekChange.emit(newDate);
  }

  formatWeekRange(): string {
    const endDate = new Date(this.weekStart);
    endDate.setDate(this.weekStart.getDate() + 6);
    
    return `${this.weekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  }

  formatDayHeader(date: Date, dayName: string): string {
    return `${date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  }

  onAppointmentClick(appointment: Appointment): void {
    this.appointmentClick.emit(appointment);
  }
}