import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { PatientFolder, MedicalFile } from './models/medical-file.model';
import { MedicalRecordsService } from './services/medical-records.service';

@Component({
  selector: 'app-medical-records',
  standalone:false,
  templateUrl: './medical-records.component.html',
  styleUrls: ['./medical-records.component.scss']
})
export class MedicalRecordsComponent implements OnInit, OnDestroy {
  folders: PatientFolder[] = [];
  selectedFolderId: string | null = null;
  searchQuery = '';
  
  // UI State
  showNewFolderModal = false;
  showNewFileModal = false;
  
  // Editing state
  editingFolderId: string | null = null;
  editingFileId: string | null = null;
  editValue = '';
  
  // Form state
  newFolderName = '';
  newFolderPatientId = '';
  
  // Selection state
  selectedFiles: Set<string> = new Set();
  
  private subscription: Subscription | null = null;

  constructor(private medicalRecordsService: MedicalRecordsService) {}

  ngOnInit(): void {
    this.subscription = this.medicalRecordsService.folders$.subscribe(folders => {
      this.folders = folders;
    });
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
  }

  get filteredFolders(): PatientFolder[] {
    return this.folders.filter(folder =>
      folder.patientName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
      folder.patientId.toLowerCase().includes(this.searchQuery.toLowerCase())
    );
  }

  get selectedFolder(): PatientFolder | undefined {
    return this.folders.find(f => f.id === this.selectedFolderId);
  }

  get allFilesSelected(): boolean {
    return this.selectedFolder ? this.selectedFiles.size === this.selectedFolder.files.length : false;
  }

  selectFolder(folderId: string): void {
    this.selectedFolderId = folderId;
    this.selectedFiles.clear();
  }

  toggleAllFiles(event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    if (this.selectedFolder) {
      if (checkbox.checked) {
        this.selectedFiles = new Set(this.selectedFolder.files.map(f => f.id));
      } else {
        this.selectedFiles.clear();
      }
    }
  }

  toggleFileSelection(fileId: string): void {
    if (this.selectedFiles.has(fileId)) {
      this.selectedFiles.delete(fileId);
    } else {
      this.selectedFiles.add(fileId);
    }
  }

  // Folder operations
  openNewFolderModal(): void {
    this.newFolderName = '';
    this.newFolderPatientId = '';
    this.showNewFolderModal = true;
  }

  createFolder(): void {
    if (this.newFolderName.trim() && this.newFolderPatientId.trim()) {
      const newFolder: PatientFolder = {
        id: Date.now().toString(),
        patientName: this.newFolderName,
        patientId: this.newFolderPatientId,
        dateCreated: new Date().toISOString().split('T')[0],
        files: []
      };
      this.medicalRecordsService.addFolder(newFolder);
      this.closeNewFolderModal();
    }
  }

  closeNewFolderModal(): void {
    this.showNewFolderModal = false;
    this.newFolderName = '';
    this.newFolderPatientId = '';
  }

  startRenameFolder(folder: PatientFolder): void {
    this.editingFolderId = folder.id;
    this.editValue = folder.patientName;
  }

  cancelRenameFolder(): void {
    this.editingFolderId = null;
    this.editValue = '';
  }

  confirmRenameFolder(folderId: string): void {
    if (this.editValue.trim()) {
      this.medicalRecordsService.updateFolder(folderId, this.editValue);
      this.cancelRenameFolder();
    }
  }

  deleteFolder(folderId: string): void {
    if (confirm('Are you sure you want to delete this patient folder and all its files?')) {
      this.medicalRecordsService.deleteFolder(folderId);
      if (this.selectedFolderId === folderId) {
        this.selectedFolderId = null;
      }
    }
  }

  // File operations
  openNewFileModal(): void {
    this.showNewFileModal = true;
  }

  closeNewFileModal(): void {
    this.showNewFileModal = false;
  }

  createFile(): void {
    if (this.selectedFolderId) {
      const newFile: MedicalFile = {
        id: Date.now().toString(),
        name: 'New Document.pdf',
        type: 'PDF',
        size: '0 KB',
        date: new Date().toISOString().split('T')[0]
      };
      this.medicalRecordsService.addFile(this.selectedFolderId, newFile);
      this.closeNewFileModal();
    }
  }

  startRenameFile(file: MedicalFile): void {
    this.editingFileId = file.id;
    this.editValue = file.name;
  }

  cancelRenameFile(): void {
    this.editingFileId = null;
    this.editValue = '';
  }

  confirmRenameFile(folderId: string, fileId: string): void {
    if (this.editValue.trim()) {
      this.medicalRecordsService.updateFile(folderId, fileId, this.editValue);
      this.cancelRenameFile();
    }
  }

  deleteFile(folderId: string, fileId: string): void {
    if (confirm('Are you sure you want to delete this file?')) {
      this.medicalRecordsService.deleteFile(folderId, fileId);
      this.selectedFiles.delete(fileId);
    }
  }

  downloadFile(fileName: string): void {
    alert(`Downloading: ${fileName}`);
  }

  exportSelectedFiles(): void {
    if (this.selectedFiles.size > 0) {
      alert(`Exporting ${this.selectedFiles.size} file(s)`);
      this.selectedFiles.clear();
    }
  }

  // Helper methods
  getInitials(name: string): string {
    return name.charAt(0).toUpperCase();
  }

  getFileIcon(type: string): string {
    const iconMap: { [key: string]: string } = {
      'PDF': 'file-text',
      'Image': 'image',
      'Document': 'file-text'
    };
    return iconMap[type] || 'file';
  }
}