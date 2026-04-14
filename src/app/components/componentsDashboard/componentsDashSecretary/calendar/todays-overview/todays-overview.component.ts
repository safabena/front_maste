import { Component, Input, OnInit } from '@angular/core';
import { Appointment } from '../model/appointment.model';

@Component({
  selector: 'app-todays-overview',
  standalone:false,
  templateUrl: './todays-overview.component.html',
  styleUrls: ['./todays-overview.component.scss']
})
export class TodaysOverviewComponent implements OnInit {
  @Input() appointments: Appointment[] = [];

  todayStats = {
    total: 0,
    completed: 0,
    pending: 0,
    missed: 0,
    upcoming: 0
  };

  todayDate = new Date();

  ngOnInit(): void {
    this.calculateStats();
  }

  calculateStats(): void {
    const today = this.todayDate.toISOString().split('T')[0];
    const todayAppointments = this.appointments.filter(apt => apt.date === today);

    this.todayStats = {
      total: todayAppointments.length,
      completed: todayAppointments.filter(apt => apt.status === 'completed').length,
      pending: todayAppointments.filter(apt => apt.status === 'pending').length,
      missed: todayAppointments.filter(apt => apt.status === 'missed').length,
      upcoming: todayAppointments.filter(apt => apt.status === 'upcoming').length
    };
  }

  getUpcomingAppointments(): Appointment[] {
    const today = this.todayDate.toISOString().split('T')[0];
    return this.appointments
      .filter(apt => apt.date === today && (apt.status === 'upcoming' || apt.status === 'pending'))
      .sort((a, b) => a.time.localeCompare(b.time))
      .slice(0, 3);
  }

  formatDate(): string {
    return this.todayDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}