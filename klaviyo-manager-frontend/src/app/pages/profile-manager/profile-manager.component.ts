import { Component, OnInit } from '@angular/core';
import { ProfileService, Profile } from '../../services/profile.service';
import {ProfileTableComponent} from '../../components/profile-table/profile-table.component';
import {EngagementModalComponent} from '../../components/engagement-modal/engagement-modal.component';
import {MatDialog} from '@angular/material/dialog';
import {CommonModule} from '@angular/common';
import {MatToolbar} from '@angular/material/toolbar';
import {MatButton} from '@angular/material/button';

@Component({
  selector: 'app-profile-manager',
  templateUrl: './profile-manager.component.html',
  imports: [
    CommonModule,
    ProfileTableComponent,
    MatToolbar,
    MatButton
  ],
  styleUrls: ['./profile-manager.component.scss']
})
export class ProfileManagerComponent implements OnInit {
  profiles: Profile[] = [];
  selectedProfileIds: number[] = [];
  showModal = false;

  constructor(private profileService: ProfileService, private dialog: MatDialog) {}

  ngOnInit(): void {
    this.fetchProfiles();
  }

  fetchProfiles(): void {
    this.profileService.getProfiles().subscribe((data) => {
      this.profiles = data;
    });
  }

  onSelectedChange(selectedIds: number[]): void {
    this.selectedProfileIds = selectedIds;
  }

  openModal(): void {
    const dialogRef = this.dialog.open(EngagementModalComponent, {
      width: '400px',
      data: { selectedIds: this.selectedProfileIds }
    });

    dialogRef.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.selectedProfileIds = []; // Reset selected IDs
        this.fetchProfiles(); // refresh tags
      }
    });
  }

  onModalClose(submitted: boolean): void {
    this.showModal = false;
    if (submitted) {
      this.fetchProfiles();
    }
  }
}
