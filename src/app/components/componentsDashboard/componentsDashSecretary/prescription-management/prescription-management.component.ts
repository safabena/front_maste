import { Component, OnInit } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
}

interface Prescription {
  id: string;
  date: string;
  diagnosis: string;
  medications: Medication[];
  notes: string;
  refills: number;
  status: 'active' | 'completed' | 'expired';
}

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  email: string;
  address: string;
  prescriptions: Prescription[];
}

interface Doctor {
  name: string;
  specialty: string;
  license: string;
  phone: string;
  email: string;
}

@Component({
  selector: 'app-prescription-management',
  standalone:false,
  templateUrl: './prescription-management.component.html',
  styleUrls: ['./prescription-management.component.scss']
})
export class PrescriptionManagementComponent implements OnInit {
  doctor: Doctor = {
    name: 'Dr. Sarah Anderson',
    specialty: 'Internal Medicine',
    license: 'MD-2018-4729',
    phone: '+1 (555) 123-4567',
    email: 'dr.anderson@healthcare.com'
  };

  patients: Patient[] = [];
  selectedPatient: Patient | null = null;
  selectedPrescription: Prescription | null = null;
  searchQuery: string = '';
  filterStatus: 'all' | 'active' | 'completed' | 'expired' = 'all';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit(): void {
    this.initializePatients();
  }

  private initializePatients(): void {
    this.patients = [
      {
        id: 'PT-001',
        name: 'John Miller',
        age: 45,
        gender: 'Male',
        phone: '+1 (555) 234-5678',
        email: 'john.miller@email.com',
        address: '123 Oak Street, Boston, MA 02101',
        prescriptions: [
          {
            id: 'RX-001',
            date: '2026-04-10',
            diagnosis: 'Hypertension',
            medications: [
              {
                name: 'Lisinopril',
                dosage: '10mg',
                frequency: 'Once daily',
                duration: '30 days',
                instructions: 'Take in the morning with water'
              },
              {
                name: 'Hydrochlorothiazide',
                dosage: '25mg',
                frequency: 'Once daily',
                duration: '30 days',
                instructions: 'Take with food'
              }
            ],
            notes: 'Monitor blood pressure weekly. Follow up in 4 weeks.',
            refills: 3,
            status: 'active'
          },
          {
            id: 'RX-002',
            date: '2026-03-15',
            diagnosis: 'Upper Respiratory Infection',
            medications: [
              {
                name: 'Amoxicillin',
                dosage: '500mg',
                frequency: 'Three times daily',
                duration: '7 days',
                instructions: 'Take with meals. Complete full course.'
              }
            ],
            notes: 'Rest and increase fluid intake.',
            refills: 0,
            status: 'completed'
          }
        ]
      },
      {
        id: 'PT-002',
        name: 'Emily Davis',
        age: 32,
        gender: 'Female',
        phone: '+1 (555) 345-6789',
        email: 'emily.davis@email.com',
        address: '456 Maple Avenue, Boston, MA 02102',
        prescriptions: [
          {
            id: 'RX-003',
            date: '2026-04-12',
            diagnosis: 'Type 2 Diabetes',
            medications: [
              {
                name: 'Metformin',
                dosage: '500mg',
                frequency: 'Twice daily',
                duration: '90 days',
                instructions: 'Take with breakfast and dinner'
              },
              {
                name: 'Glipizide',
                dosage: '5mg',
                frequency: 'Once daily',
                duration: '90 days',
                instructions: 'Take 30 minutes before breakfast'
              }
            ],
            notes: 'Monitor blood glucose levels. Diet and exercise counseling provided.',
            refills: 2,
            status: 'active'
          }
        ]
      },
      {
        id: 'PT-003',
        name: 'Robert Thompson',
        age: 58,
        gender: 'Male',
        phone: '+1 (555) 456-7890',
        email: 'robert.thompson@email.com',
        address: '789 Pine Road, Boston, MA 02103',
        prescriptions: [
          {
            id: 'RX-004',
            date: '2026-04-08',
            diagnosis: 'Hyperlipidemia',
            medications: [
              {
                name: 'Atorvastatin',
                dosage: '20mg',
                frequency: 'Once daily',
                duration: '90 days',
                instructions: 'Take at bedtime'
              }
            ],
            notes: 'Advised on low-fat diet. Lipid panel in 3 months.',
            refills: 3,
            status: 'active'
          },
          {
            id: 'RX-005',
            date: '2026-02-20',
            diagnosis: 'Seasonal Allergies',
            medications: [
              {
                name: 'Cetirizine',
                dosage: '10mg',
                frequency: 'Once daily',
                duration: '30 days',
                instructions: 'Take in the evening'
              }
            ],
            notes: 'Avoid known allergens.',
            refills: 2,
            status: 'completed'
          }
        ]
      },
      {
        id: 'PT-004',
        name: 'Maria Garcia',
        age: 41,
        gender: 'Female',
        phone: '+1 (555) 567-8901',
        email: 'maria.garcia@email.com',
        address: '321 Elm Street, Boston, MA 02104',
        prescriptions: [
          {
            id: 'RX-006',
            date: '2026-04-11',
            diagnosis: 'Migraine',
            medications: [
              {
                name: 'Sumatriptan',
                dosage: '50mg',
                frequency: 'As needed',
                duration: '30 days',
                instructions: 'Take at onset of migraine. Max 2 doses per day.'
              }
            ],
            notes: 'Keep headache diary. Avoid triggers.',
            refills: 1,
            status: 'active'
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
        patient.prescriptions.some(p => p.status === this.filterStatus)
      );
    }

    return filtered;
  }

  getActivePrescriptionsCount(patient: Patient): number {
    return patient.prescriptions.filter(p => p.status === 'active').length;
  }

  getFilteredPrescriptions(patient: Patient): Prescription[] {
    if (this.filterStatus === 'all') {
      return patient.prescriptions;
    }
    return patient.prescriptions.filter(p => p.status === this.filterStatus);
  }

  selectPatient(patient: Patient): void {
    this.selectedPatient = patient;
    this.selectedPrescription = null;
  }

  selectPrescription(prescription: Prescription): void {
    this.selectedPrescription = prescription;
  }

  closeModal(): void {
    this.selectedPrescription = null;
  }

  printPrescription(prescription: Prescription, patient: Patient): void {
    const printContent = this.generatePrintHTML(prescription, patient);
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    }
  }

  private generatePrintHTML(prescription: Prescription, patient: Patient): string {
    return `
      <html>
        <head>
          <title>Prescription - ${prescription.id}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; max-width: 800px; margin: 0 auto; }
            .header { border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
            .doctor-info { margin-bottom: 10px; }
            .patient-info { background: #f5f5f5; padding: 15px; margin: 20px 0; border-radius: 5px; }
            .prescription-details { margin: 20px 0; }
            .medication { border: 1px solid #ddd; padding: 15px; margin: 10px 0; border-radius: 5px; }
            .footer { margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; }
            h1 { margin: 0 0 10px 0; }
            h2 { margin: 20px 0 10px 0; color: #333; }
            .label { font-weight: bold; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>${this.doctor.name}</h1>
            <div class="doctor-info">${this.doctor.specialty}</div>
            <div class="doctor-info">License: ${this.doctor.license}</div>
            <div class="doctor-info">Phone: ${this.doctor.phone} | Email: ${this.doctor.email}</div>
          </div>

          <div class="patient-info">
            <h2>Patient Information</h2>
            <div><span class="label">Name:</span> ${patient.name}</div>
            <div><span class="label">Patient ID:</span> ${patient.id}</div>
            <div><span class="label">Age:</span> ${patient.age} years | <span class="label">Gender:</span> ${patient.gender}</div>
            <div><span class="label">Phone:</span> ${patient.phone}</div>
            <div><span class="label">Address:</span> ${patient.address}</div>
          </div>

          <div class="prescription-details">
            <h2>Prescription Details</h2>
            <div><span class="label">Prescription ID:</span> ${prescription.id}</div>
            <div><span class="label">Date:</span> ${prescription.date}</div>
            <div><span class="label">Diagnosis:</span> ${prescription.diagnosis}</div>
          </div>

          <h2>Medications</h2>
          ${prescription.medications.map(med => `
            <div class="medication">
              <div style="font-size: 18px; font-weight: bold; margin-bottom: 10px;">${med.name} - ${med.dosage}</div>
              <div><span class="label">Frequency:</span> ${med.frequency}</div>
              <div><span class="label">Duration:</span> ${med.duration}</div>
              <div><span class="label">Instructions:</span> ${med.instructions}</div>
            </div>
          `).join('')}

          <div style="margin: 20px 0;">
            <div><span class="label">Refills Authorized:</span> ${prescription.refills}</div>
            <div style="margin-top: 10px;"><span class="label">Additional Notes:</span> ${prescription.notes}</div>
          </div>

          <div class="footer">
            <div style="margin-top: 60px;">
              <div>_________________________________</div>
              <div style="margin-top: 5px;">${this.doctor.name}</div>
              <div>Date: ${new Date().toLocaleDateString()}</div>
            </div>
          </div>
        </body>
      </html>
    `;
  }

  exportPrescription(prescription: Prescription, patient: Patient): void {
    const exportData = {
      doctor: this.doctor,
      patient: {
        id: patient.id,
        name: patient.name,
        age: patient.age,
        gender: patient.gender,
        phone: patient.phone,
        email: patient.email,
        address: patient.address
      },
      prescription: prescription,
      exportDate: new Date().toISOString()
    };

    this.downloadJSON(exportData, `prescription-${prescription.id}-${patient.name.replace(/\s+/g, '-')}.json`);
  }

  exportAllPrescriptions(): void {
    const allPrescriptions = this.patients.flatMap(patient =>
      patient.prescriptions.map(prescription => ({
        doctor: this.doctor,
        patient: {
          id: patient.id,
          name: patient.name,
          age: patient.age,
          gender: patient.gender,
          phone: patient.phone,
          email: patient.email,
          address: patient.address
        },
        prescription: prescription
      }))
    );

    this.downloadJSON(allPrescriptions, `all-prescriptions-${new Date().toISOString().split('T')[0]}.json`);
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

  getStatusClass(status: string): string {
    switch(status) {
      case 'active': return 'status-active';
      case 'completed': return 'status-completed';
      case 'expired': return 'status-expired';
      default: return '';
    }
  }

  getStatusText(status: string): string {
    return status.charAt(0).toUpperCase() + status.slice(1);
  }
}