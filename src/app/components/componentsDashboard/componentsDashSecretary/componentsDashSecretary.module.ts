import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbToastModule, NgbProgressbarModule, NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { RouterModule, Routes } from '@angular/router';

// Plugins
import { FlatpickrModule } from 'angularx-flatpickr';
import { CountUpModule } from 'ngx-countup';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { SimplebarAngularModule } from 'simplebar-angular';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { LightboxModule } from 'ngx-lightbox';

// Icons & Lottie
import { defineElement } from "@lordicon/element";
import lottie from 'lottie-web';

import { DashboardSecretaryModule } from './dashboard/dashboard-secretary.module'; 

// Import du composant parent pour la route
import { DashboardComponent } from './dashboard/dashboard.component';


const routes: Routes = [
  {
    path: '',
    component: DashboardComponent, 
    data: { title: 'Secretary Dashboard' }
  },
  
  {
    path: '',
    loadChildren: () => import('../componentsDashSecretary/Communications/communications.module').then(m => m.CommunicationsModule),
  },
  {
    path: 'Patients',
    loadChildren: () => import('./patients/patients.module').then(m => m.PatientModel),
  },
 
  {
    path: 'Appointments',
    loadChildren: () => import('../componentsDashSecretary/appointment/appointment.module').then(m => m.AppointmentsModule),
  },
  {
    path: 'calendar',
    loadChildren: () => import('./calendar/calendar.module').then(m => m.CalendarModule),
  },
 
  {
    path: 'dossier',
    loadChildren: () => import('./medical-records/medical-records.module').then(m => m.MedicalRecordsModule),
  },
  {
    path: 'ordonnances',
    loadChildren: () => import('./prescription-management/prescription-management.module').then(m => m.PrescriptionManagementModule),
  },
  {
    path: 'PatientsManagement',
    loadChildren: () => import('../componentsDashSecretary/PatientsManagment/PatientsManagement.module').then(m => m.PatientsManagementModule),
  },
  {
    path: 'Invoices',
    loadChildren: () => import('./billing-invoicing/billing-invoicing.module').then(m => m.BillingInvoicingModule),
  },
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgbToastModule,
    NgbProgressbarModule,
    NgbDropdownModule,
    CountUpModule,
    NgApexchartsModule,
    SimplebarAngularModule,
    SlickCarouselModule,
    LightboxModule,
    LeafletModule,
    FlatpickrModule.forRoot(),
    RouterModule.forChild(routes),
   
   
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ComponentsDashSecretaryModule {
  constructor() {
    defineElement(lottie.loadAnimation);
  }
}