export interface MedicalFile {
  id: string;
  name: string;
  type: string;
  size: string;
  date: string;
}

export interface PatientFolder {
  id: string;
  patientName: string;
  patientId: string;
  dateCreated: string;
  files: MedicalFile[];
}