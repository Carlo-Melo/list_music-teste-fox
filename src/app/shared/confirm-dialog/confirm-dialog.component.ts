import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';

export interface ConfirmDialogData {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  template: `
    <div class="confirm-dialog">
      <i class="material-icons" style="font-size: 32px; color: var(--nt-danger-text);">warning_amber</i>
      <h3>{{ data.title }}</h3>
      <p>{{ data.message }}</p>
      <div class="confirm-actions">
        <button class="bg-black text-white p-2 rounded-md" (click)="dialogRef.close(false)">
          {{ data.cancelText || 'Cancelar' }}
        </button>
        <button class="bg-red-500 text-white p-2 rounded-md" (click)="dialogRef.close(true)">
          {{ data.confirmText || 'Excluir' }}
        </button>
      </div>
    </div>
  `
})
export class ConfirmDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ConfirmDialogData
  ) {}
}
