import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule,FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { LucideAngularModule, Plus, Eye, Edit, Trash2, Download, Search } from 'lucide-angular';
interface Invoice {
  id: string;
  transaction: string;
  clientName: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
}
@Component({
  selector: 'app-edit-invoice',
  standalone: true,
  imports: [CommonModule,FormsModule,LucideAngularModule],
  templateUrl: './edit-invoice.component.html',
  styleUrl: './edit-invoice.component.scss'
})
export class EditInvoiceComponent {
        // Exposer les icônes pour le template
  readonly Plus = Plus;
  readonly Eye = Eye;
  readonly Edit = Edit;
  readonly Trash2 = Trash2;
  readonly Download = Download;
  readonly Search = Search;

  searchTerm: string = '';

  invoices: Invoice[] = [
    {
      id: 'FAC-001',
      transaction: 'TRX-2026-0847',
      clientName: 'Sarah Johnson',
      date: '2026-04-01',
      amount: 645.00,
      status: 'Paid',
    },
    {
      id: 'FAC-002',
      transaction: 'TRX-2026-0848',
      clientName: 'Michael Chen',
      date: '2026-04-02',
      amount: 320.00,
      status: 'Pending',
    },
    {
      id: 'FAC-003',
      transaction: 'TRX-2026-0849',
      clientName: 'Emma Martinez',
      date: '2026-04-03',
      amount: 875.50,
      status: 'Paid',
    },
    {
      id: 'FAC-004',
      transaction: 'TRX-2026-0850',
      clientName: 'James Wilson',
      date: '2026-04-03',
      amount: 1240.00,
      status: 'Overdue',
    },
    {
      id: 'FAC-005',
      transaction: 'TRX-2026-0851',
      clientName: 'Sophie Dubois',
      date: '2026-04-04',
      amount: 495.00,
      status: 'Pending',
    },
    {
      id: 'FAC-006',
      transaction: 'TRX-2026-0852',
      clientName: 'David Brown',
      date: '2026-04-04',
      amount: 780.00,
      status: 'Paid',
    },
  ];

  get filteredInvoices(): Invoice[] {
    if (!this.searchTerm.trim()) {
      return this.invoices;
    }
    
    const term = this.searchTerm.toLowerCase();
    return this.invoices.filter(
      (invoice) =>
        invoice.clientName.toLowerCase().includes(term) ||
        invoice.id.toLowerCase().includes(term) ||
        invoice.transaction.toLowerCase().includes(term)
    );
  }

  getTotalAmount(): string {
    return this.invoices.reduce((sum, inv) => sum + inv.amount, 0).toFixed(2);
  }

  getPaidCount(): number {
    return this.invoices.filter((inv) => inv.status === 'Paid').length;
  }

  getPendingCount(): number {
    return this.invoices.filter((inv) => inv.status === 'Pending').length;
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'Paid':
        return 'status-paid';
      case 'Pending':
        return 'status-pending';
      case 'Overdue':
        return 'status-overdue';
      default:
        return '';
    }
  }

  handleView(id: string): void {
    console.log('Voir facture:', id);
  }

  handleEdit(id: string): void {
    console.log('Modifier facture:', id);
  }

  handleDelete(id: string): void {
    console.log('Supprimer facture:', id);
  }

  handleDownload(id: string): void {
    console.log('Télécharger facture:', id);
  }

  handleAddInvoice(): void {
    console.log('Ajouter une nouvelle facture');
  }
}