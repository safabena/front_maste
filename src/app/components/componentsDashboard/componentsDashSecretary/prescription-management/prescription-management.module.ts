import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { PrescriptionManagementComponent } from './prescription-management.component';
const routes: Routes = [
  { path: '', component: PrescriptionManagementComponent  }
];
@NgModule({
  declarations: [
    PrescriptionManagementComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
  ],
  exports: [
    PrescriptionManagementComponent
  ]
})
export class PrescriptionManagementModule { }