import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProfileService, Profile } from './profile.service';

describe('ProfileService', () => {
  let service: ProfileService;
  let httpMock: HttpTestingController;

  const dummyProfiles: Profile[] = [
    { id: 1, email: 'test1@example.com', first_name: 'Test', last_name: 'One', engagement: 'low' },
    { id: 2, email: 'test2@example.com', first_name: 'Test', last_name: 'Two', engagement: 'medium' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProfileService]
    });

    service = TestBed.inject(ProfileService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // Ensure no unexpected requests
  });

  it('should fetch profiles via GET', () => {
    service.getProfiles().subscribe((profiles) => {
      expect(profiles.length).toBe(2);
      expect(profiles).toEqual(dummyProfiles);
    });

    const req = httpMock.expectOne('http://localhost:3000/profiles');
    expect(req.request.method).toBe('GET');
    req.flush(dummyProfiles);
  });

  it('should send profile tag update via POST', () => {
    const ids = [1, 2];
    const engagement = 'very high';

    service.tagProfiles(ids, engagement).subscribe((res) => {
      expect(res).toBeTruthy();
    });

    const req = httpMock.expectOne('http://localhost:3000/profiles/tag');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({
      profile_ids: ids,
      engagement
    });

    req.flush({ success: true });
  });
});
