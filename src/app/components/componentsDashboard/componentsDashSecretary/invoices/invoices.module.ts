import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  NgbToastModule, NgbProgressbarModule
} from '@ng-bootstrap/ng-bootstrap';

import { FlatpickrModule } from 'angularx-flatpickr';
import { CountUpModule } from 'ngx-countup';
import { NgApexchartsModule } from 'ng-apexcharts';
import { LeafletModule } from '@bluehalo/ngx-leaflet';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { SimplebarAngularModule } from 'simplebar-angular';

// Swiper Slider
import { SlickCarouselModule } from 'ngx-slick-carousel';

import { LightboxModule } from 'ngx-lightbox';

// Load Icons
import { defineElement } from "@lordicon/element";
import lottie from 'lottie-web';
import { RouterModule, Routes } from '@angular/router';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';

import { CreateInvoiceComponent } from 'src/app/components/componentsDashboard/componentsDashSecretary/invoices/create-invoice/create-invoice.component';
import { EditInvoiceComponent } from 'src/app/components/componentsDashboard/componentsDashSecretary/invoices/edit-invoice/edit-invoice.component';
import { ViewInvoicesComponent } from 'src/app/components/componentsDashboard/componentsDashSecretary/invoices/view-invoices/view-invoices.component';


import { ReactiveFormsModule } from '@angular/forms';
import { createTranslateLoader } from 'src/app/app.module';
import { HttpClient } from '@angular/common/http';
import { LanguageService } from 'src/app/core/services/language.service';




// Pages Routing
// import { PagesRoutingModule } from "./pages-routing.module";
 const routes: Routes = [
  {
      path: '',
      //component: AdduserComponent,
      data: {
          title: 'Invoices'
      }, 
      children: [ 
          {
              path: 'create',
              component: CreateInvoiceComponent,
              data: {
                  title: 'create invoice'
              }
          },
          {
              path: 'edit/:id',
              component: EditInvoiceComponent,
              data: {
                  title: 'Edit invoice'
              }
          },
          {
              path: 'view/:id',
              component: ViewInvoicesComponent,
              data: {
                  title: 'View invoices'
              }
          }
        ]
 } 
]

@NgModule({
  declarations: [ 

  ],
  imports: [
    CommonModule,
    FormsModule,
    NgbToastModule,
    NgbProgressbarModule,
    FlatpickrModule.forRoot(),
    RouterModule,
    RouterModule.forChild(routes),
    CountUpModule,
    NgApexchartsModule,
    LeafletModule,
    NgbDropdownModule,
    SimplebarAngularModule,
    SlickCarouselModule,
    LightboxModule,
    TranslateModule,
    ReactiveFormsModule,
    CreateInvoiceComponent,
    EditInvoiceComponent, 
    ViewInvoicesComponent
  ],
  exports: [RouterModule],
  providers: [LanguageService],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class InvoicesModule {
  constructor() {
    defineElement(lottie.loadAnimation);
  }
}