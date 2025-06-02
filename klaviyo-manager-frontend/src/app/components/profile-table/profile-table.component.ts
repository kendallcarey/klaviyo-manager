import { Component, Input, Output, EventEmitter, ViewChild, AfterViewInit, OnChanges, SimpleChanges } from '@angular/core';
import {MatTableDataSource, MatTable, MatTableModule} from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { Profile } from '../../services/profile.service';
import {MatSort, MatSortModule} from '@angular/material/sort';

@Component({
  standalone: true,
  selector: 'app-profile-table',
  templateUrl: './profile-table.component.html',
  styleUrls: ['./profile-table.component.scss'],
  imports: [
    CommonModule,
    MatTableModule,
    MatCheckboxModule,
    MatChipsModule,
    MatSortModule
  ]
})
export class ProfileTableComponent implements AfterViewInit, OnChanges {
  @Input() selectedIds: number[] = [];
  @Output() selected = new EventEmitter<number[]>();

  private _selectedIds = new Set<number>();

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['selectedIds']) {
      this._selectedIds = new Set(this.selectedIds);
    }
  }

  @ViewChild(MatTable) table!: MatTable<Profile>;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = ['select', 'email', 'first_name', 'last_name', 'engagement'];
  dataSource = new MatTableDataSource<Profile>([]);


  @Input() set profiles(value: Profile[]) {
    this.dataSource = new MatTableDataSource(value);
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }

  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
  }

  toggleSelection(id: number): void {
    if (this._selectedIds.has(id)) {
      this._selectedIds.delete(id);
    } else {
      this._selectedIds.add(id);
    }

    this.selected.emit(Array.from(this._selectedIds));
  }

  isSelected(id: number): boolean {
    return this._selectedIds.has(id);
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
