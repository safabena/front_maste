import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentComponent } from './appointment.component';
import { AppointmentListComponent } from './appointment-list/appointment-list.component';
import { AppointmentDialogComponent } from './appointment-dialog/appointment-dialog.component';

import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
const routes: Routes = [
  {
    path: '',
    component: AppointmentComponent 
  }
];

@NgModule({
  declarations: [
    AppointmentComponent,
    AppointmentListComponent,
    AppointmentDialogComponent
    
  ],
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule,
    RouterModule.forChild(routes) 
  ]
})
export class AppointmentsModule {}