import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EngagementModalComponent } from './engagement-modal.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ProfileService } from '../../services/profile.service';
import { of } from 'rxjs';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

describe('EngagementModalComponent', () => {
  let component: EngagementModalComponent;
  let fixture: ComponentFixture<EngagementModalComponent>;
  let profileServiceSpy: jasmine.SpyObj<ProfileService>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<EngagementModalComponent>>;

  beforeEach(async () => {
    profileServiceSpy = jasmine.createSpyObj('ProfileService', ['tagProfiles']);
    dialogRefSpy = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      imports: [
        EngagementModalComponent,
        CommonModule,
        MatFormFieldModule,
        MatSelectModule,
        MatButtonModule,
        NoopAnimationsModule
      ],
      providers: [
        { provide: ProfileService, useValue: profileServiceSpy },
        { provide: MatDialogRef, useValue: dialogRefSpy },
        { provide: MAT_DIALOG_DATA, useValue: { selectedIds: [1, 2] } }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(EngagementModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should render all tag options', () => {
    expect(component.tags.length).toBeGreaterThan(0);
  });

  it('should disable submit button when no tag is selected', () => {
    component.selectedTag = '';
    fixture.detectChanges();

    const submitBtn: HTMLButtonElement = fixture.nativeElement.querySelector('button[color="primary"]');
    expect(submitBtn.disabled).toBeTrue();
  });

  it('should call profileService and close dialog on submit', () => {
    component.selectedTag = 'medium';
    profileServiceSpy.tagProfiles.and.returnValue(of({}));

    component.submit();

    expect(profileServiceSpy.tagProfiles).toHaveBeenCalledWith([1, 2], 'medium');
    expect(dialogRefSpy.close).toHaveBeenCalledWith(true);
  });

  it('should close dialog with false on cancel', () => {
    component.close();
    expect(dialogRefSpy.close).toHaveBeenCalledWith(false);
  });
});
