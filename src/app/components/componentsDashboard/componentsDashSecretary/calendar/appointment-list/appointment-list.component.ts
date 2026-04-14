import { Component, Input, Output, EventEmitter, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { Appointment } from '../model/appointment.model';

@Component({
  selector: 'app-appointment-list',
  standalone: false,
  templateUrl: './appointment-list.component.html',
  styleUrls: ['./appointment-list.component.scss']
})
export class AppointmentListComponent implements OnInit, OnChanges {
  @Input() appointments: Appointment[] = [];
  @Output() appointmentClick = new EventEmitter<Appointment>();
  
  filteredAppointments: Appointment[] = [];
  searchTerm = '';
  selectedStatusFilter = 'all';
  selectedDateFilter = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  sortBy = 'date';
  sortOrder = 'asc';
  
  statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' },
    { value: 'missed', label: 'Missed' }
  ];
  
  dateOptions = [
    { value: 'all', label: 'All Dates' },
    { value: 'today', label: 'Today' },
    { value: 'tomorrow', label: 'Tomorrow' },
    { value: 'this-week', label: 'This Week' },
    { value: 'next-week', label: 'Next Week' }
  ];

  ngOnInit(): void {
    this.applyFilters();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['appointments']) {
      this.applyFilters();
    }
  }

  applyFilters(): void {
    let filtered = [...this.appointments];
    
    // Search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(apt => 
        apt.patientName.toLowerCase().includes(term) ||
        apt.treatment.toLowerCase().includes(term) ||
        apt.patientPhone.includes(term) ||
        apt.staffMember.toLowerCase().includes(term)
      );
    }
    
    // Status filter
    if (this.selectedStatusFilter !== 'all') {
      filtered = filtered.filter(apt => apt.status === this.selectedStatusFilter);
    }
    
    // Date filter
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - today.getDay() + 1);
    const weekEnd = new Date(weekStart);
    weekEnd.setDate(weekStart.getDate() + 6);
    const nextWeekStart = new Date(weekStart);
    nextWeekStart.setDate(weekStart.getDate() + 7);
    const nextWeekEnd = new Date(nextWeekStart);
    nextWeekEnd.setDate(nextWeekStart.getDate() + 6);
    
    switch (this.selectedDateFilter) {
      case 'today':
        filtered = filtered.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate.toDateString() === today.toDateString();
        });
        break;
      case 'tomorrow':
        filtered = filtered.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate.toDateString() === tomorrow.toDateString();
        });
        break;
      case 'this-week':
        filtered = filtered.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate >= weekStart && aptDate <= weekEnd;
        });
        break;
      case 'next-week':
        filtered = filtered.filter(apt => {
          const aptDate = new Date(apt.date);
          return aptDate >= nextWeekStart && aptDate <= nextWeekEnd;
        });
        break;
    }
    
    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (this.sortBy) {
        case 'date':
          comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
          break;
        case 'time':
          comparison = a.time.localeCompare(b.time);
          break;
        case 'patientName':
          comparison = a.patientName.localeCompare(b.patientName);
          break;
        case 'status':
          comparison = a.status.localeCompare(b.status);
          break;
        default:
          comparison = 0;
      }
      return this.sortOrder === 'asc' ? comparison : -comparison;
    });
    
    this.filteredAppointments = filtered;
    this.currentPage = 1;
  }
  
  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.applyFilters();
  }
  
  onStatusFilterChange(event: Event): void {
    this.selectedStatusFilter = (event.target as HTMLSelectElement).value;
    this.applyFilters();
  }
  
  onDateFilterChange(event: Event): void {
    this.selectedDateFilter = (event.target as HTMLSelectElement).value;
    this.applyFilters();
  }
  
  onSortChange(event: Event): void {
    this.sortBy = (event.target as HTMLSelectElement).value;
    this.applyFilters();
  }
  
  toggleSortOrder(): void {
    this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    this.applyFilters();
  }
  
  get paginatedAppointments(): Appointment[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return this.filteredAppointments.slice(start, end);
  }
  
  get totalPages(): number {
    return Math.ceil(this.filteredAppointments.length / this.itemsPerPage);
  }
  
  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
  
  getStatusBadgeClass(status: string): string {
    const classes: Record<string, string> = {
      upcoming: 'status-upcoming',
      pending: 'status-pending',
      completed: 'status-completed',
      missed: 'status-missed'
    };
    return classes[status] || '';
  }
  
  printList(): void {
    const printContent = document.getElementById('appointment-list-print');
    
    if (printContent) {
      const printWindow = window.open('', '_blank');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
          <head>
            <title>Appointment List - The Patient</title>
            <style>
              * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
              }
              body {
                font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                padding: 40px;
                color: #111827;
              }
              .print-header {
                text-align: center;
                margin-bottom: 30px;
                padding-bottom: 20px;
                border-bottom: 2px solid #e5e7eb;
              }
              .print-header h1 {
                font-size: 24px;
                margin-bottom: 8px;
              }
              .print-header p {
                color: #6b7280;
                font-size: 14px;
              }
              table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
              }
              th {
                background-color: #f3f4f6;
                padding: 12px;
                text-align: left;
                font-weight: 600;
                font-size: 14px;
                border: 1px solid #e5e7eb;
              }
              td {
                padding: 12px;
                border: 1px solid #e5e7eb;
                font-size: 14px;
              }
              .status-badge {
                display: inline-block;
                padding: 4px 8px;
                border-radius: 12px;
                font-size: 12px;
                font-weight: 500;
              }
              .status-upcoming {
                background-color: #dbeafe;
                color: #1e40af;
              }
              .status-pending {
                background-color: #fef3c7;
                color: #92400e;
              }
              .status-completed {
                background-color: #d1fae5;
                color: #065f46;
              }
              .status-missed {
                background-color: #fee2e2;
                color: #991b1b;
              }
              .footer {
                margin-top: 30px;
                text-align: center;
                font-size: 12px;
                color: #6b7280;
                padding-top: 20px;
                border-top: 1px solid #e5e7eb;
              }
              @media print {
                body {
                  padding: 20px;
                }
              }
            </style>
          </head>
          <body>
            <div class="print-header">
              <h1>Appointment List</h1>
              <p>Generated on ${new Date().toLocaleString()}</p>
              <p>Total Appointments: ${this.filteredAppointments.length}</p>
            </div>
            ${this.generatePrintTable()}
            <div class="footer">
              <p>The Patient - Appointment Management System</p>
            </div>
            <script>
              window.onload = () => {
                window.print();
                setTimeout(() => window.close(), 500);
              };
            <\/script>
          </body>
          </html>
        `);
        printWindow.document.close();
      }
    }
  }
  
  private generatePrintTable(): string {
    let html = '<table><thead><tr>';
    html += '<th>Date</th><th>Time</th><th>Patient Name</th><th>Treatment</th><th>Duration</th><th>Status</th>';
    html += '</tr></thead><tbody>';
    
    this.filteredAppointments.forEach(apt => {
      html += `<tr>
        <td>${new Date(apt.date).toLocaleDateString()}</td>
        <td>${apt.time}</td>
        <td>${apt.patientName}</td>
        <td>${apt.treatment}</td>
        <td>${apt.duration} min</td>
       
        <td><span class="status-badge ${this.getStatusBadgeClass(apt.status)}">${apt.status.toUpperCase()}</span></td>
      </tr>`;
    });
    
    html += '</tbody></table>';
    return html;
  }
  
  onAppointmentClick(appointment: Appointment): void {
    this.appointmentClick.emit(appointment);
  }
}