import { Component, OnInit } from '@angular/core';

interface InvoiceItem {
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

interface Payment {
  id: string;
  date: string;
  amount: number;
  method: 'cash' | 'card' | 'check';
  checkNumber?: string;
  cardLast4?: string;
  notes?: string;
}

interface Invoice {
  id: string;
  date: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  paid: number;
  balance: number;
  status: 'paid' | 'partial' | 'unpaid' | 'overpaid';
  payments: Payment[];
  notes?: string;
}

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  invoices: Invoice[];
}

@Component({
  selector: 'app-billing-invoicing',
  standalone:false,
  templateUrl: './billing-invoicing.component.html',
  styleUrls: ['./billing-invoicing.component.scss']
})
export class BillingInvoicingComponent implements OnInit {
  Math = Math;
  parseInt = parseInt;
  parseFloat = parseFloat;
  patients: Patient[] = [];
  selectedPatient: Patient | null = null;
  selectedInvoice: Invoice | null = null;
  searchQuery: string = '';
  filterStatus: 'all' | 'paid' | 'partial' | 'unpaid' | 'overpaid' = 'all';
  showAddInvoiceModal: boolean = false;
  showEditInvoiceModal: boolean = false;
  editingInvoice: Invoice | null = null;

  // Form state
  formDate: string = '';
  formDueDate: string = '';
  formItems: InvoiceItem[] = [];
  formNotes: string = '';

  constructor() {}

  ngOnInit(): void {
    this.initializePatients();
    this.resetForm();
  }

  private initializePatients(): void {
    this.patients = [
      {
        id: 'PT-001',
        name: 'John Miller',
        email: 'john.miller@email.com',
        phone: '+1 (555) 234-5678',
        address: '123 Oak Street, Boston, MA 02101',
        invoices: [
          {
            id: 'INV-2026-001',
            date: '2026-04-01',
            dueDate: '2026-04-15',
            items: [
              { description: 'Annual Physical Examination', quantity: 1, unitPrice: 250.00, total: 250.00 },
              { description: 'Blood Work - Complete Panel', quantity: 1, unitPrice: 180.00, total: 180.00 },
              { description: 'X-Ray Imaging', quantity: 1, unitPrice: 320.00, total: 320.00 }
            ],
            subtotal: 750.00,
            tax: 60.00,
            total: 810.00,
            paid: 810.00,
            balance: 0,
            status: 'paid',
            payments: [
              { id: 'PAY-001', date: '2026-04-05', amount: 810.00, method: 'card', cardLast4: '4532', notes: 'Full payment' }
            ]
          },
          {
            id: 'INV-2026-002',
            date: '2026-04-10',
            dueDate: '2026-04-24',
            items: [
              { description: 'Follow-up Consultation', quantity: 1, unitPrice: 150.00, total: 150.00 },
              { description: 'Prescription Medications', quantity: 1, unitPrice: 85.00, total: 85.00 }
            ],
            subtotal: 235.00,
            tax: 18.80,
            total: 253.80,
            paid: 150.00,
            balance: 103.80,
            status: 'partial',
            payments: [
              { id: 'PAY-002', date: '2026-04-11', amount: 150.00, method: 'cash', notes: 'Partial payment' }
            ]
          }
        ]
      },
      {
        id: 'PT-002',
        name: 'Emily Davis',
        email: 'emily.davis@email.com',
        phone: '+1 (555) 345-6789',
        address: '456 Maple Avenue, Boston, MA 02102',
        invoices: [
          {
            id: 'INV-2026-003',
            date: '2026-03-28',
            dueDate: '2026-04-11',
            items: [
              { description: 'Diabetes Management Consultation', quantity: 1, unitPrice: 200.00, total: 200.00 },
              { description: 'Lab Tests - A1C and Glucose', quantity: 1, unitPrice: 120.00, total: 120.00 }
            ],
            subtotal: 320.00,
            tax: 25.60,
            total: 345.60,
            paid: 0,
            balance: 345.60,
            status: 'unpaid',
            payments: []
          }
        ]
      },
      {
        id: 'PT-003',
        name: 'Robert Thompson',
        email: 'robert.thompson@email.com',
        phone: '+1 (555) 456-7890',
        address: '789 Pine Road, Boston, MA 02103',
        invoices: [
          {
            id: 'INV-2026-004',
            date: '2026-04-08',
            dueDate: '2026-04-22',
            items: [
              { description: 'Cardiology Consultation', quantity: 1, unitPrice: 300.00, total: 300.00 },
              { description: 'EKG Test', quantity: 1, unitPrice: 180.00, total: 180.00 },
              { description: 'Lipid Panel', quantity: 1, unitPrice: 95.00, total: 95.00 }
            ],
            subtotal: 575.00,
            tax: 46.00,
            total: 621.00,
            paid: 650.00,
            balance: -29.00,
            status: 'overpaid',
            payments: [
              { id: 'PAY-003', date: '2026-04-09', amount: 650.00, method: 'check', checkNumber: '1523', notes: 'Overpayment - credit on account' }
            ]
          }
        ]
      },
      {
        id: 'PT-004',
        name: 'Maria Garcia',
        email: 'maria.garcia@email.com',
        phone: '+1 (555) 567-8901',
        address: '321 Elm Street, Boston, MA 02104',
        invoices: [
          {
            id: 'INV-2026-005',
            date: '2026-04-12',
            dueDate: '2026-04-26',
            items: [
              { description: 'Migraine Treatment Consultation', quantity: 1, unitPrice: 175.00, total: 175.00 },
              { description: 'Neurological Assessment', quantity: 1, unitPrice: 225.00, total: 225.00 }
            ],
            subtotal: 400.00,
            tax: 32.00,
            total: 432.00,
            paid: 200.00,
            balance: 232.00,
            status: 'partial',
            payments: [
              { id: 'PAY-004', date: '2026-04-13', amount: 100.00, method: 'cash', notes: 'First installment' },
              { id: 'PAY-005', date: '2026-04-13', amount: 100.00, method: 'card', cardLast4: '8821', notes: 'Second installment' }
            ]
          }
        ]
      }
    ];
  }

  get filteredPatients(): Patient[] {
    let filtered = this.patients.filter(patient =>
      patient.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      patient.id.toLowerCase().includes(this.searchQuery.toLowerCase())
    );

    if (this.filterStatus !== 'all') {
      filtered = filtered.filter(patient =>
        patient.invoices.some(inv => inv.status === this.filterStatus)
      );
    }

    return filtered;
  }

  getTotalOwed(patient: Patient): number {
    return patient.invoices.reduce((sum, inv) => sum + (inv.balance > 0 ? inv.balance : 0), 0);
  }

  getFilteredInvoices(patient: Patient): Invoice[] {
    if (this.filterStatus === 'all') {
      return patient.invoices;
    }
    return patient.invoices.filter(inv => inv.status === this.filterStatus);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'paid': return 'status-paid';
      case 'partial': return 'status-partial';
      case 'unpaid': return 'status-unpaid';
      case 'overpaid': return 'status-overpaid';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }

  getPaymentMethodIconClass(method: string): string {
    switch (method) {
      case 'cash': return 'icon-cash';
      case 'card': return 'icon-card';
      case 'check': return 'icon-check';
      default: return '';
    }
  }

  calculateInvoiceStatus(total: number, paid: number): 'paid' | 'partial' | 'unpaid' | 'overpaid' {
    if (paid === 0) return 'unpaid';
    if (paid >= total) return paid > total ? 'overpaid' : 'paid';
    return 'partial';
  }

  resetForm(): void {
    this.formDate = '';
    this.formDueDate = '';
    this.formItems = [{ description: '', quantity: 1, unitPrice: 0, total: 0 }];
    this.formNotes = '';
  }

  selectPatient(patient: Patient): void {
    this.selectedPatient = patient;
    this.selectedInvoice = null;
  }

  selectInvoice(invoice: Invoice): void {
    this.selectedInvoice = invoice;
  }

  closeModal(): void {
    this.showAddInvoiceModal = false;
    this.showEditInvoiceModal = false;
    this.editingInvoice = null;
    this.selectedInvoice = null;
    this.resetForm();
  }

  openAddInvoiceModal(): void {
    this.resetForm();
    this.showAddInvoiceModal = true;
  }

  openEditModal(invoice: Invoice): void {
    this.editingInvoice = invoice;
    this.formDate = invoice.date;
    this.formDueDate = invoice.dueDate;
    this.formItems = [...invoice.items];
    this.formNotes = invoice.notes || '';
    this.showEditInvoiceModal = true;
  }

  handleAddItem(): void {
    this.formItems.push({ description: '', quantity: 1, unitPrice: 0, total: 0 });
  }

  handleRemoveItem(index: number): void {
    if (this.formItems.length > 1) {
      this.formItems = this.formItems.filter((_, i) => i !== index);
    }
  }

  handleItemChange(index: number, field: keyof InvoiceItem, value: string | number): void {
    const updatedItems = [...this.formItems];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value
    };

    if (field === 'quantity' || field === 'unitPrice') {
      updatedItems[index].total = updatedItems[index].quantity * updatedItems[index].unitPrice;
    }

    this.formItems = updatedItems;
  }

  calculateFormTotals(): { subtotal: number; tax: number; total: number } {
    const subtotal = this.formItems.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    return { subtotal, tax, total };
  }

  handleAddInvoice(): void {
    if (!this.selectedPatient || !this.formDate || !this.formDueDate || 
        this.formItems.some(item => !item.description)) {
      alert('Please fill in all required fields');
      return;
    }

    const { subtotal, tax, total } = this.calculateFormTotals();
    const invoiceNumber = `INV-2026-${String(Date.now()).slice(-3)}`;

    const newInvoice: Invoice = {
      id: invoiceNumber,
      date: this.formDate,
      dueDate: this.formDueDate,
      items: [...this.formItems],
      subtotal,
      tax,
      total,
      paid: 0,
      balance: total,
      status: 'unpaid',
      payments: [],
      notes: this.formNotes
    };

    this.patients = this.patients.map(p =>
      p.id === this.selectedPatient!.id
        ? { ...p, invoices: [...p.invoices, newInvoice] }
        : p
    );

    if (this.selectedPatient) {
      this.selectedPatient = this.patients.find(p => p.id === this.selectedPatient!.id) || null;
    }

    this.closeModal();
  }

  handleEditInvoice(): void {
    if (!this.selectedPatient || !this.editingInvoice || !this.formDate || !this.formDueDate || 
        this.formItems.some(item => !item.description)) {
      alert('Please fill in all required fields');
      return;
    }

    const { subtotal, tax, total } = this.calculateFormTotals();
    const oldPaid = this.editingInvoice.paid;
    const balance = total - oldPaid;

    const updatedInvoice: Invoice = {
      ...this.editingInvoice,
      date: this.formDate,
      dueDate: this.formDueDate,
      items: [...this.formItems],
      subtotal,
      tax,
      total,
      balance,
      status: this.calculateInvoiceStatus(total, oldPaid),
      notes: this.formNotes
    };

    this.patients = this.patients.map(p =>
      p.id === this.selectedPatient!.id
        ? {
            ...p,
            invoices: p.invoices.map(inv =>
              inv.id === this.editingInvoice!.id ? updatedInvoice : inv
            )
          }
        : p
    );

    if (this.selectedPatient) {
      this.selectedPatient = this.patients.find(p => p.id === this.selectedPatient!.id) || null;
    }

    this.closeModal();
  }

  handleDeleteInvoice(invoiceId: string): void {
    if (!this.selectedPatient) return;

    if (confirm('Are you sure you want to delete this invoice? This action cannot be undone.')) {
      this.patients = this.patients.map(p =>
        p.id === this.selectedPatient!.id
          ? { ...p, invoices: p.invoices.filter(inv => inv.id !== invoiceId) }
          : p
      );

      if (this.selectedPatient) {
        this.selectedPatient = this.patients.find(p => p.id === this.selectedPatient!.id) || null;
      }

      if (this.selectedInvoice?.id === invoiceId) {
        this.selectedInvoice = null;
      }
    }
  }

  getTotalStats(): { totalBilled: number; totalPaid: number; totalOutstanding: number } {
    let totalBilled = 0;
    let totalPaid = 0;
    let totalOutstanding = 0;

    this.patients.forEach(patient => {
      patient.invoices.forEach(invoice => {
        totalBilled += invoice.total;
        totalPaid += invoice.paid;
        if (invoice.balance > 0) {
          totalOutstanding += invoice.balance;
        }
      });
    });

    return { totalBilled, totalPaid, totalOutstanding };
  }

  printInvoice(invoice: Invoice, patient: Patient): void {
    const printContent = this.generatePrintHTML(invoice, patient);
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }
  }

  private generatePrintHTML(invoice: Invoice, patient: Patient): string {
    return `
      <html>
        <head>
          <title>Invoice ${invoice.id}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
            .header { display: flex; justify-content: space-between; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
            .company { font-size: 24px; font-weight: bold; }
            .invoice-info { text-align: right; }
            .patient-info { background: #f5f5f5; padding: 15px; margin: 20px 0; border-radius: 5px; }
            .items-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            .items-table th, .items-table td { padding: 10px; text-align: left; border-bottom: 1px solid #ddd; }
            .items-table th { background: #f5f5f5; font-weight: bold; }
            .totals { margin-left: auto; width: 300px; margin-top: 20px; }
            .totals-row { display: flex; justify-content: space-between; padding: 8px 0; }
            .totals-row.total { font-size: 18px; font-weight: bold; border-top: 2px solid #000; margin-top: 10px; padding-top: 10px; }
            .payment-section { margin-top: 30px; }
            .payment-item { background: #f9f9f9; padding: 10px; margin: 5px 0; border-radius: 3px; }
          </style>
        </head>
        <body>
          <div class="header">
            <div>
              <div class="company">HealthCare Clinic</div>
              <div>123 Medical Plaza, Boston, MA 02101</div>
              <div>Phone: (555) 100-2000</div>
              <div>Email: billing@healthcare.com</div>
            </div>
            <div class="invoice-info">
              <h1 style="margin: 0;">INVOICE</h1>
              <div style="margin-top: 10px;">
                <strong>${invoice.id}</strong>
              </div>
              <div>Date: ${invoice.date}</div>
              <div>Due Date: ${invoice.dueDate}</div>
            </div>
          </div>

          <div class="patient-info">
            <h3 style="margin: 0 0 10px 0;">Bill To:</h3>
            <div><strong>${patient.name}</strong></div>
            <div>${patient.id}</div>
            <div>${patient.address}</div>
            <div>${patient.phone}</div>
            <div>${patient.email}</div>
          </div>

          <table class="items-table">
            <thead>
              <tr>
                <th>Description</th>
                <th style="text-align: center;">Quantity</th>
                <th style="text-align: right;">Unit Price</th>
                <th style="text-align: right;">Total</th>
              </tr>
            </thead>
            <tbody>
              ${invoice.items.map(item => `
                <tr>
                  <td>${item.description}</td>
                  <td style="text-align: center;">${item.quantity}</td>
                  <td style="text-align: right;">$${item.unitPrice.toFixed(2)}</td>
                  <td style="text-align: right;">$${item.total.toFixed(2)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="totals">
            <div class="totals-row">
              <span>Subtotal:</span>
              <span>$${invoice.subtotal.toFixed(2)}</span>
            </div>
            <div class="totals-row">
              <span>Tax (8%):</span>
              <span>$${invoice.tax.toFixed(2)}</span>
            </div>
            <div class="totals-row total">
              <span>Total:</span>
              <span>$${invoice.total.toFixed(2)}</span>
            </div>
            <div class="totals-row">
              <span>Amount Paid:</span>
              <span>$${invoice.paid.toFixed(2)}</span>
            </div>
            <div class="totals-row" style="font-weight: bold; ${invoice.balance < 0 ? 'color: #1e40af;' : invoice.balance > 0 ? 'color: #991b1b;' : 'color: #065f46;'}">
              <span>${invoice.balance < 0 ? 'Overpayment (Credit):' : 'Balance Due:'}</span>
              <span>$${Math.abs(invoice.balance).toFixed(2)}</span>
            </div>
          </div>

          ${invoice.payments.length > 0 ? `
            <div class="payment-section">
              <h3>Payment History</h3>
              ${invoice.payments.map(payment => `
                <div class="payment-item">
                  <div style="display: flex; justify-content: space-between;">
                    <div>
                      <strong>$${payment.amount.toFixed(2)}</strong> -
                      ${payment.method.toUpperCase()}
                      ${payment.checkNumber ? ` - Check #${payment.checkNumber}` : ''}
                      ${payment.cardLast4 ? ` - Card ending ${payment.cardLast4}` : ''}
                    </div>
                    <div>${payment.date}</div>
                  </div>
                  ${payment.notes ? `<div style="font-size: 12px; color: #666; margin-top: 5px;">${payment.notes}</div>` : ''}
                </div>
              `).join('')}
            </div>
          ` : ''}

          <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; font-size: 12px; color: #666;">
            <p><strong>Payment Terms:</strong> Payment is due within 15 days of invoice date.</p>
            <p><strong>Payment Methods:</strong> We accept Cash, Credit/Debit Cards, and Checks.</p>
            <p>Thank you for your business!</p>
          </div>
        </body>
      </html>
    `;
  }

  exportInvoice(invoice: Invoice, patient: Patient): void {
    const exportData = {
      invoice: invoice,
      patient: {
        id: patient.id,
        name: patient.name,
        email: patient.email,
        phone: patient.phone,
        address: patient.address
      },
      exportDate: new Date().toISOString()
    };

    this.downloadJSON(exportData, `invoice-${invoice.id}-${patient.name.replace(/\s+/g, '-')}.json`);
  }

  private downloadJSON(data: any, filename: string): void {
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }
}