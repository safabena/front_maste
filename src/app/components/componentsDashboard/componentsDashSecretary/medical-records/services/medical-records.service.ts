import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { PatientFolder, MedicalFile } from '../models/medical-file.model';

@Injectable({
  providedIn: 'root'
})
export class MedicalRecordsService {
  private foldersSubject = new BehaviorSubject<PatientFolder[]>(this.getMockData());
  folders$ = this.foldersSubject.asObservable();

  private getMockData(): PatientFolder[] {
    return [
      {
        id: '1',
        patientName: 'Sarah Johnson',
        patientId: 'PT-2024-001',
        dateCreated: '2024-01-15',
        files: [
          { id: 'f1', name: 'Blood Test Results.pdf', type: 'PDF', size: '2.4 MB', date: '2024-03-20' },
          { id: 'f2', name: 'X-Ray Chest.jpg', type: 'Image', size: '5.1 MB', date: '2024-03-18' },
          { id: 'f3', name: 'Prescription March 2024.pdf', type: 'PDF', size: '856 KB', date: '2024-03-15' },
        ]
      },
      {
        id: '2',
        patientName: 'Michael Chen',
        patientId: 'PT-2024-002',
        dateCreated: '2024-02-10',
        files: [
          { id: 'f4', name: 'Annual Physical Report.pdf', type: 'PDF', size: '1.8 MB', date: '2024-04-01' },
          { id: 'f5', name: 'Vaccination Record.pdf', type: 'PDF', size: '512 KB', date: '2024-03-25' },
        ]
      },
      {
        id: '3',
        patientName: 'Emma Williams',
        patientId: 'PT-2024-003',
        dateCreated: '2024-03-05',
        files: [
          { id: 'f6', name: 'MRI Scan Report.pdf', type: 'PDF', size: '8.2 MB', date: '2024-04-05' },
          { id: 'f7', name: 'Treatment Plan.docx', type: 'Document', size: '245 KB', date: '2024-04-03' },
          { id: 'f8', name: 'Lab Results April.pdf', type: 'PDF', size: '1.2 MB', date: '2024-04-02' },
        ]
      }
    ];
  }

  getFolders(): Observable<PatientFolder[]> {
    return this.folders$;
  }

  addFolder(folder: PatientFolder): void {
    const current = this.foldersSubject.value;
    this.foldersSubject.next([...current, folder]);
  }

  updateFolder(id: string, patientName: string): void {
    const current = this.foldersSubject.value;
    const updated = current.map(folder =>
      folder.id === id ? { ...folder, patientName } : folder
    );
    this.foldersSubject.next(updated);
  }

  deleteFolder(id: string): void {
    const current = this.foldersSubject.value;
    const updated = current.filter(folder => folder.id !== id);
    this.foldersSubject.next(updated);
  }

  addFile(folderId: string, file: MedicalFile): void {
    const current = this.foldersSubject.value;
    const updated = current.map(folder =>
      folder.id === folderId
        ? { ...folder, files: [...folder.files, file] }
        : folder
    );
    this.foldersSubject.next(updated);
  }

  updateFile(folderId: string, fileId: string, newName: string): void {
    const current = this.foldersSubject.value;
    const updated = current.map(folder =>
      folder.id === folderId
        ? {
            ...folder,
            files: folder.files.map(file =>
              file.id === fileId ? { ...file, name: newName } : file
            )
          }
        : folder
    );
    this.foldersSubject.next(updated);
  }

  deleteFile(folderId: string, fileId: string): void {
    const current = this.foldersSubject.value;
    const updated = current.map(folder =>
      folder.id === folderId
        ? { ...folder, files: folder.files.filter(file => file.id !== fileId) }
        : folder
    );
    this.foldersSubject.next(updated);
  }
}