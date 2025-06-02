import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProfileTableComponent } from './profile-table.component';
import { Profile } from '../../services/profile.service';
import { By } from '@angular/platform-browser';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';

describe('ProfileTableComponent', () => {
  let component: ProfileTableComponent;
  let fixture: ComponentFixture<ProfileTableComponent>;

  const mockProfiles: Profile[] = [
    { id: 1, email: 'one@example.com', first_name: 'One', last_name: 'Test', engagement: 'high' },
    { id: 2, email: 'two@example.com', first_name: 'Two', last_name: 'Test', engagement: null }
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfileTableComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileTableComponent);
    component = fixture.componentInstance;
    component.profiles = mockProfiles;
    fixture.detectChanges();
  });

  it('renders all profile rows', () => {
    const rows = fixture.debugElement.queryAll(By.css('tr.mat-mdc-row'));
    expect(rows.length).toBe(2);
  });

  it('emits selected profile IDs on checkbox toggle', () => {
    spyOn(component.selected, 'emit');

    const checkboxes = fixture.debugElement.queryAll(By.css('mat-checkbox input'));
    checkboxes[0].nativeElement.click();
    fixture.detectChanges();

    expect(component.selected.emit).toHaveBeenCalledWith([1]);
  });
});
