import { Component, OnInit } from '@angular/core';
import { Appointment } from './models/appointment.model';

@Component({
  selector: 'app-appointment',
  standalone:false,
  templateUrl: './appointment.component.html',
  styleUrls: ['./appointment.component.scss']
})
export class AppointmentComponent implements OnInit {
  appointments: Appointment[] = [];
  filteredAppointments: Appointment[] = [];
  filterType: string = 'all';
  dialogOpen = false;
  editingAppointment: Appointment | null = null;
  searchTerm: string = '';

  // Données d'exemple avec les bons types
  private initialAppointments: Appointment[] = [
    {
      id: '1',
      patientName: 'Marie Dubois',
      date: '2026-04-15',
      time: '09:00',
      type: 'confirme',  // Changé de 'confirmed' à 'confirme'
      reason: 'Consultation générale',
      phone: '01 23 45 67 89',
      email: 'marie.dubois@email.com'
    },
    {
      id: '2',
      patientName: 'Jean Martin',
      date: '2026-04-15',
      time: '10:30',
      type: 'en-attente',  // Changé de 'pending' à 'en-attente'
      reason: 'Suivi de traitement',
      phone: '01 23 45 67 90',
      email: 'jean.martin@email.com'
    },
    {
      id: '3',
      patientName: 'Sophie Bernard',
      date: '2026-04-16',
      time: '14:00',
      type: 'annule',  // Changé de 'cancelled' à 'annule'
      reason: 'Contrôle annuel',
      phone: '01 23 45 67 91',
      email: 'sophie.bernard@email.com'
    },
    {
      id: '4',
      patientName: 'Pierre Leroy',
      date: '2026-04-16',
      time: '15:30',
      type: 'confirme',  // Changé de 'confirmed' à 'confirme'
      reason: 'Urgence',
      phone: '01 23 45 67 92',
      email: 'pierre.leroy@email.com'
    },
    {
      id: '5',
      patientName: 'Isabelle Moreau',
      date: '2026-04-17',
      time: '11:00',
      type: 'en-attente',  // Changé de 'pending' à 'en-attente'
      reason: 'Vaccination',
      phone: '01 23 45 67 93',
      email: 'isabelle.moreau@email.com'
    }
  ];

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    const stored = localStorage.getItem('appointments');
    if (stored) {
      this.appointments = JSON.parse(stored);
    } else {
      this.appointments = this.initialAppointments;
    }
    this.applyFilters();
  }

  saveToLocalStorage(): void {
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }

  applyFilters(): void {
    let filtered = [...this.appointments];

    // Filtre par type
    if (this.filterType !== 'all') {
      filtered = filtered.filter(apt => apt.type === this.filterType);
    }

    // Filtre par recherche
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase().trim();
      filtered = filtered.filter(apt =>
        apt.patientName.toLowerCase().includes(term) ||
        apt.phone.includes(term) ||
        apt.reason.toLowerCase().includes(term)
      );
    }

    // Tri par date et heure
    filtered.sort((a, b) => {
      const dateTimeA = new Date(`${a.date}T${a.time}`).getTime();
      const dateTimeB = new Date(`${b.date}T${b.time}`).getTime();
      return dateTimeA - dateTimeB;
    });

    this.filteredAppointments = filtered;
  }

  onFilterChange(type: string): void {
    this.filterType = type;
    this.applyFilters();
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  openAddDialog(): void {
    this.editingAppointment = null;
    this.dialogOpen = true;
  }

  openEditDialog(appointment: Appointment): void {
    this.editingAppointment = appointment;
    this.dialogOpen = true;
  }

  deleteAppointment(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce rendez-vous ?')) {
      this.appointments = this.appointments.filter(apt => apt.id !== id);
      this.saveToLocalStorage();
      this.applyFilters();
    }
  }

  saveAppointment(appointmentData: Omit<Appointment, 'id'> & { id?: string }): void {
    if (appointmentData.id) {
      // Modification
      this.appointments = this.appointments.map(apt =>
        apt.id === appointmentData.id
          ? { ...appointmentData, id: apt.id } as Appointment
          : apt
      );
    } else {
      // Ajout
      const newAppointment: Appointment = {
        ...appointmentData,
        id: Date.now().toString(),
      } as Appointment;
      this.appointments = [...this.appointments, newAppointment];
    }
    this.saveToLocalStorage();
    this.applyFilters();
    this.dialogOpen = false;
  }

  printPage(): void {
    window.print();
  }

  getStatistics() {
    return {
      total: this.appointments.length,
      confirme: this.appointments.filter(a => a.type === 'confirme').length,
      enAttente: this.appointments.filter(a => a.type === 'en-attente').length,
      annule: this.appointments.filter(a => a.type === 'annule').length
    };
  }

  getBadgeClass(type: string): string {
    const classes: Record<string, string> = {
      'confirme': 'doctor-badge--confirmed',
      'en-attente': 'doctor-badge--pending',
      'annule': 'doctor-badge--cancelled'
    };
    return classes[type] || '';
  }

  getBadgeText(type: string): string {
    const texts: Record<string, string> = {
      'confirme': 'Confirmé',
      'en-attente': 'En attente',
      'annule': 'Annulé'
    };
    return texts[type] || type;
  }

  getAvatarInitials(name: string): string {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  }

  getAvatarColor(name: string): string {
    const colors = ['blue', 'teal', 'amber', 'rose'];
    const index = name.length % colors.length;
    return colors[index];
  }
}