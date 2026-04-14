import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrdonnancesComponent } from './ordonnances.component';
import { RouterModule, Routes } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonComponentsDashModule } from'../../commonComponentsDash/common-components-dash.module';
const routes: Routes = [
  {
    path: '',
    component: OrdonnancesComponent
  }
];

@NgModule({
  declarations: [
    OrdonnancesComponent
  ],
  imports: [
    CommonModule,
    CommonComponentsDashModule,
    FormsModule, 
    ReactiveFormsModule,
    RouterModule.forChild(routes) 
  ]
})
export class OrdonnanceModule {}