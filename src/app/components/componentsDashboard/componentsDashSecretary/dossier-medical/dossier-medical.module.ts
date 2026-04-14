import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DossierMedicalComponent } from './dossier-medical.component';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
const routes: Routes = [
  {
    path: '',
    component: DossierMedicalComponent
  }
];

@NgModule({
  declarations: [
    DossierMedicalComponent
  ],
  imports: [
    CommonModule,
    FormsModule, 
    ReactiveFormsModule,
    RouterModule.forChild(routes) 
  ]
})
export class DossierMedicalModule {}