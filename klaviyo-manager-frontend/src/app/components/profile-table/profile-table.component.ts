import { Component, Input, Output, EventEmitter, ViewChild, AfterViewInit } from '@angular/core';
import {MatTableDataSource, MatTable, MatTableModule} from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { Profile } from '../../services/profile.service';

@Component({
  standalone: true,
  selector: 'app-profile-table',
  templateUrl: './profile-table.component.html',
  styleUrls: ['./profile-table.component.scss'],
  imports: [
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatChipsModule
  ]
})
export class ProfileTableComponent implements AfterViewInit {
  @Output() selected = new EventEmitter<number[]>();
  @ViewChild(MatTable) table!: MatTable<Profile>;

  displayedColumns: string[] = ['select', 'email', 'firstName', 'lastName', 'engagement'];
  dataSource = new MatTableDataSource<Profile>([]);
  selectedIds = new Set<number>();

  @Input() set profiles(value: Profile[]) {
    this.dataSource.data = value || [];
    if (this.table) {
      this.table.renderRows(); // ✅ force render in tests
    }
  }

  ngAfterViewInit(): void {
    this.table.renderRows(); // for initial empty render
  }

  toggleSelection(id: number): void {
    this.selectedIds.has(id) ? this.selectedIds.delete(id) : this.selectedIds.add(id);
    this.selected.emit(Array.from(this.selectedIds));
  }

  isSelected(id: number): boolean {
    return this.selectedIds.has(id);
  }

  getColor(level: string | null): 'primary' | 'accent' | 'warn' | undefined {
    switch (level) {
      case 'very high': return 'primary';
      case 'high': return 'accent';
      case 'very low': return 'warn';
      default: return undefined;
    }
  }
}
