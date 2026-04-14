import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Plus } from 'lucide-angular';
import { RouterModule, Routes } from '@angular/router';
// Composants
import { CalendarComponent } from './calendar.component';
import { TopBarComponent } from './top-bar/top-bar.component';
import { WeeklyCalendarComponent } from './weekly-calendar/weekly-calendar.component';
import { PendingRequestsComponent } from './pending-requests/pending-requests.component';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { TodaysOverviewComponent } from './todays-overview/todays-overview.component';
import { AppointmentModalComponent } from './appointment-modal/appointment-modal.component';
import { AppointmentCardComponent } from './appointment-card/appointment-card.component';


const routes: Routes = [
  { path: '', component: CalendarComponent  }
];

@NgModule({
  declarations: [
    CalendarComponent,
    TopBarComponent,
    WeeklyCalendarComponent,
    PendingRequestsComponent,
    AppointmentListComponent,
    TodaysOverviewComponent,
    AppointmentModalComponent,
    AppointmentCardComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule,
    LucideAngularModule.pick({ Plus })
  ],
  exports: [CalendarComponent]
})
export class CalendarModule { }