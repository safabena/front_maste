import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BillingInvoicingComponent } from './billing-invoicing.component';
import { RouterModule, Routes } from '@angular/router';
const routes: Routes = [
  {
    path: '',
    component:  BillingInvoicingComponent
  }
];
@NgModule({
  declarations: [
    BillingInvoicingComponent
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(routes),
    FormsModule
  ],
  exports: [
    BillingInvoicingComponent
  ]
})
export class BillingInvoicingModule { }