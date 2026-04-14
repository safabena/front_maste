import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {ActivatedRoute,Router} from '@angular/router';
interface Service {
  code: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

interface Cabinet {
  name: string;
  address: string;
  city: string;
  phone: string;
  email: string;
  siret: string;
  assistant: string;
}

interface Patient {
  lastName: string;
  firstName: string;
  birthDate: string;
  socialSecurityNumber: string;
  address: string;
  city: string;
  phone: string;
  insurance: string;
}

interface Doctor {
  name: string;
  specialty: string;
  rpps: string;
  conventionSector: string;
}

interface Payment {
  method: string;
  transactionNumber: string;
  amountPaid: number;
  paymentDate: string;
}

interface Invoice {
  number: string;
  date: string;
  dueDate: string;
  consultationTime: string;
  cabinet: Cabinet;
  patient: Patient;
  doctor: Doctor;
  services: Service[];
  payment: Payment;
  socialSecurityPart: number;
  insurancePart: number;
  vatRate: number;
  notes: string;
}
@Component({
  selector: 'app-view-invoices',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view-invoices.component.html',
  styleUrl: './view-invoices.component.scss'
})
export class ViewInvoicesComponent  {
      invoice: Invoice = {
    number: 'F-2026-0342',
    date: 'April 3, 2026',
    dueDate: 'May 3, 2026',
    consultationTime: '2:30 PM',
    cabinet: {
      name: 'Dr. Jean Durand Medical Office',
      address: '12 Rue de la Santé',
      city: '75014 Paris',
      phone: '+33 1 45 67 89 12',
      email: 'contact@cabinet-durand.fr',
      siret: '851 234 567 00015',
      assistant: 'Mrs. Claire Rousseau',
    },
    patient: {
      lastName: 'Dupont',
      firstName: 'Marie',
      birthDate: '03/15/1985',
      socialSecurityNumber: '2 85 03 75 123 456 78',
      address: '12 Rue des Lilas',
      city: '75012 Paris',
      phone: '+33 6 12 34 56 78',
      insurance: 'General Insurance - N° 789456123',
    },
    doctor: {
      name: 'Dr. Jean Durand',
      specialty: 'General Practitioner',
      rpps: 'RPPS 10001234567',
      conventionSector: 'Sector 1',
    },
    services: [
      { code: 'C', description: 'General consultation', quantity: 1, unitPrice: 25.00 },
      { code: 'ECG', description: 'Electrocardiogram', quantity: 1, unitPrice: 32.40 },
      { code: 'DEQP003', description: 'Blood sample', quantity: 1, unitPrice: 10.80 },
    ],
    payment: {
      method: 'Credit Card',
      transactionNumber: 'TRX-20260403-1430',
      amountPaid: 50.00,
      paymentDate: 'April 3, 2026',
    },
    socialSecurityPart: 17.50,
    insurancePart: 20.00,
    vatRate: 0,
    notes: 'Patient referred for additional tests',
  };

  get subtotal(): number {
    return this.invoice.services.reduce((acc, service) => acc + (service.unitPrice * service.quantity), 0);
  }

  get vatAmount(): number {
    return this.subtotal * this.invoice.vatRate;
  }

  get total(): number {
    return this.subtotal + this.vatAmount;
  }

  get remainingToPay(): number {
    return this.total - this.invoice.payment.amountPaid;
  }

  get patientRemaining(): number {
    return this.total - this.invoice.socialSecurityPart - this.invoice.insurancePart;
  }

  print(): void {
    window.print();
  }

  downloadPDF(): void {
    console.log('Download PDF');
  }

}