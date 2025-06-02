import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ProfileManagerComponent } from './profile-manager.component';
import { ProfileService, Profile } from '../../services/profile.service';
import { of } from 'rxjs';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { ProfileTableComponent } from '../../components/profile-table/profile-table.component';

describe('ProfileManagerComponent', () => {
  let component: ProfileManagerComponent;
  let fixture: ComponentFixture<ProfileManagerComponent>;
  let profileServiceSpy: jasmine.SpyObj<ProfileService>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  const mockProfiles: Profile[] = [
    { id: 1, email: 'test@example.com', first_name: 'Test', last_name: 'User', engagement: 'low' }
  ];

  beforeEach(async () => {
    profileServiceSpy = jasmine.createSpyObj('ProfileService', ['getProfiles', 'tagProfiles']);
    dialogSpy = jasmine.createSpyObj('MatDialog', ['open']);

    await TestBed.configureTestingModule({
      imports: [ProfileManagerComponent, CommonModule, MatDialogModule, ProfileTableComponent],
      providers: [
        { provide: ProfileService, useValue: profileServiceSpy },
        { provide: MatDialog, useValue: dialogSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileManagerComponent);
    component = fixture.componentInstance;
  });

  it('should fetch profiles on init', () => {
    profileServiceSpy.getProfiles.and.returnValue(of(mockProfiles));

    fixture.detectChanges(); // triggers ngOnInit

    expect(profileServiceSpy.getProfiles).toHaveBeenCalled();
    expect(component.profiles).toEqual(mockProfiles);
  });

  it('should open the modal when openModal is called and there are selected IDs', () => {
    component.selectedProfileIds = [1];

    const fakeDialogRef = { afterClosed: () => of(false) };
    dialogSpy.open.and.returnValue(fakeDialogRef as any);

    component.openModal();

    expect(dialogSpy.open).toHaveBeenCalled();
  });

  it('should refresh profiles when modal closes with true', fakeAsync(() => {
    component.selectedProfileIds = [1];
    const fakeDialogRef = { afterClosed: () => of(true) };
    dialogSpy.open.and.returnValue(fakeDialogRef as any);

    profileServiceSpy.getProfiles.and.returnValue(of(mockProfiles));

    component.openModal();
    tick(); // simulate async close

    expect(profileServiceSpy.getProfiles).toHaveBeenCalledTimes(1); // once from refresh
  }));
});
