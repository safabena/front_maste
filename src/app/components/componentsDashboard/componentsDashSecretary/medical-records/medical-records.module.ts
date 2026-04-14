import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Folder, FileText, Plus, Trash2, Edit2, Download, Upload, Search, MoreVertical, X, Check, FolderPlus, FilePlus, Image, File, ArrowUp, ArrowDown, Printer } from 'lucide-angular';
import { RouterModule, Routes } from '@angular/router';
import { MedicalRecordsComponent } from './medical-records.component';

const routes: Routes = [
  { path: '', component: MedicalRecordsComponent }
];

@NgModule({
  declarations: [
    MedicalRecordsComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule.forChild(routes),
    LucideAngularModule.pick({
      Folder,
      FileText,
      Plus,
      Trash2,
      Edit2,
      Download,
      Upload,
      Search,
      MoreVertical,
      X,
      Check,
      FolderPlus,
      FilePlus,
      Image,
      File,
      ArrowUp,
      ArrowDown,
      Printer
    })
  ],
  exports: [MedicalRecordsComponent]
})
export class MedicalRecordsModule { }