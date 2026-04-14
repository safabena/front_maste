import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientsComponent } from './patients.component';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PatientRiskBadgeComponent } from './components/patient-risk-badge.component';
import { PatientFormComponent } from './components/patient-form/patient-form.component';
import { PatientDetailsComponent } from './components/patient-details/patient-details.component';
import { LucideAngularModule } from 'lucide-angular';
import { Eye, Edit, Trash2, Plus, Search } from 'lucide-angular';

const routes: Routes = [
  {
    path: '',
    component: PatientsComponent
  }
];

@NgModule({
  declarations: [
    PatientsComponent,
    PatientFormComponent,
    PatientDetailsComponent,
    PatientRiskBadgeComponent
  ],
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule,
    LucideAngularModule.pick({ Eye, Edit, Trash2, Plus, Search }),
    RouterModule.forChild(routes) 
  ],
  providers: []
})
export class PatientModel {} 