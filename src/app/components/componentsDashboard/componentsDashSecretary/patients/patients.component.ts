import { Component, OnInit } from '@angular/core';
import { Eye, Edit, Trash2, Plus, Search } from 'lucide-angular';

export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface Patient {
  id: string;
  name: string;
  age: number;
  phone: string;
  chronicDisease: string;
  lastVisit: string;
  nextAppointment: string;
  risk: RiskLevel;
  bloodType: string;
}

@Component({
  selector: 'app-patients',
  standalone: false,
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.scss']
})
export class PatientsComponent implements OnInit {
  // Lucide icons
  Eye = Eye;
  Edit = Edit;
  Trash2 = Trash2;
  Plus = Plus;
  Search = Search;
  
  searchTerm: string = '';
  showAdd = false;
  showEdit = false;
  showView = false;
  showDelete = false;
  selectedPatient: Patient | null = null;
  patients: Patient[] = [];

  ngOnInit() {
    // Mock data in English
    this.patients = [
      {
        id: '1',
        name: 'Ali Ben Salah',
        age: 45,
        phone: '+216 12 345 678',
        chronicDisease: 'Diabetes',
        lastVisit: '2024-05-01',
        nextAppointment: '2024-06-01',
        risk: 'Medium',
        bloodType: 'A+'
      },
      {
        id: '2',
        name: 'Sarra Ben Ahmed',
        age: 32,
        phone: '+216 87 654 321',
        chronicDisease: 'Hypertension',
        lastVisit: '2024-04-15',
        nextAppointment: '2024-05-15',
        risk: 'High',
        bloodType: 'O-'
      },
      {
        id: '3',
        name: 'Mohamed Karoui',
        age: 58,
        phone: '+216 45 678 912',
        chronicDisease: 'Asthma',
        lastVisit: '2024-04-20',
        nextAppointment: '2024-05-20',
        risk: 'Low',
        bloodType: 'B+'
      },
      {
        id: '4',
        name: 'Leila Mansour',
        age: 27,
        phone: '+216 78 912 345',
        chronicDisease: 'None',
        lastVisit: '2024-05-05',
        nextAppointment: '2024-06-05',
        risk: 'Low',
        bloodType: 'AB+'
      },
      {
        id: '5',
        name: 'Omar Farouk',
        age: 52,
        phone: '+216 98 765 432',
        chronicDisease: 'Heart Disease',
        lastVisit: '2024-04-28',
        nextAppointment: '2024-05-28',
        risk: 'High',
        bloodType: 'B-'
      },
      {
        id: '6',
        name: 'Nadia Bouazizi',
        age: 35,
        phone: '+216 34 567 891',
        chronicDisease: 'Migraine',
        lastVisit: '2024-05-10',
        nextAppointment: '2024-06-10',
        risk: 'Medium',
        bloodType: 'O+'
      }
    ];
  }

  get filteredPatients() {
    if (!this.searchTerm) return this.patients;
    
    const term = this.searchTerm.toLowerCase();
    return this.patients.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.phone.includes(term) ||
      p.chronicDisease.toLowerCase().includes(term)
    );
  }

  addPatient(patientData: Omit<Patient, 'id'>) {
    const newPatient: Patient = {
      ...patientData,
      id: Date.now().toString()
    };
    this.patients = [...this.patients, newPatient];
    this.showAdd = false;
  }

  editPatient(patientData: Omit<Patient, 'id'>) {
    if (!this.selectedPatient) return;

    const updatedPatient: Patient = {
      ...patientData,
      id: this.selectedPatient.id
    };
    
    this.patients = this.patients.map(p =>
      p.id === this.selectedPatient!.id ? updatedPatient : p
    );

    this.showEdit = false;
    this.selectedPatient = null;
  }

  deletePatient() {
    if (!this.selectedPatient) return;

    this.patients = this.patients.filter(p => p.id !== this.selectedPatient!.id);
    this.showDelete = false;
    this.selectedPatient = null;
  }

  formatDate(date: string): string {
    if (!date) return '';
    return new Date(date).toLocaleDateString('en-US', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  }

  getRiskClass(risk: RiskLevel): string {
    switch(risk) {
      case 'High': return 'risk-high';
      case 'Medium': return 'risk-medium';
      case 'Low': return 'risk-low';
      default: return '';
    }
  }
}