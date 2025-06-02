import {Component, EventEmitter, Inject, Input, Output} from '@angular/core';
import {MatDialogRef, MAT_DIALOG_DATA, MatDialogModule} from '@angular/material/dialog';
import { ProfileService } from '../../services/profile.service';
import {CommonModule} from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatButtonModule} from '@angular/material/button';
import {MatSnackBar} from '@angular/material/snack-bar';

@Component({
  selector: 'app-engagement-modal',
  templateUrl: './engagement-modal.component.html',
  styleUrls: ['./engagement-modal.component.scss'],
  imports: [
    CommonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatSelectModule,
    MatButtonModule
  ]
})
export class EngagementModalComponent {
  @Input() selectedIds: number[] = [];
  // @Output() close = new EventEmitter<boolean>();

  selectedTag = '';
  tags = [
    'very high',
    'high',
    'medium',
    'low',
    'very low'
  ];

  constructor(
    private dialogRef: MatDialogRef<EngagementModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { selectedIds: number[] },
    private profileService: ProfileService,
    private snackBar: MatSnackBar
  ) {}

  submit(): void {
    if (!this.selectedTag) return;
    this.profileService.tagProfiles(this.data.selectedIds, this.selectedTag).subscribe(() => {
      this.snackBar.open('Tags applied successfully!', 'Dismiss', {
        duration: 3000
      });
      this.dialogRef.close(true);
    });
  }

  close(): void {
    this.dialogRef.close(false);
  }
}
