import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgbToastModule } from '@ng-bootstrap/ng-bootstrap';

// Charts & Plugins
import { NgApexchartsModule } from 'ng-apexcharts';

// Shared Module - FIX: You must import the module itself
import { CommonComponentsDashModule } from '../../commonComponentsDash/common-components-dash.module';

// Dashboard Components
import { DashboardComponent } from 'src/app/components/componentsDashboard/componentsDashSecretary/dashboard/dashboard.component';


// FIX: Do NOT import CalendarLegendComponent here if it is declared in CommonComponentsDashModule

@NgModule({
  declarations: [
    DashboardComponent,
   
  ],
  imports: [
    CommonModule,
  
    CommonComponentsDashModule, // This now provides CalendarLegendComponent to this module
    FormsModule,
    ReactiveFormsModule,
    NgbToastModule,
    NgApexchartsModule 
  ],
  exports: [
    DashboardComponent,
   
  ]
})
export class DashboardSecretaryModule { }