import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {environment} from '../../environments/environment';

export interface Profile {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  engagement: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ProfileService {
  private baseUrl = `${environment.apiBaseUrl}/profiles`;

  constructor(private http: HttpClient) {}

  getProfiles(): Observable<Profile[]> {
    return this.http.get<Profile[]>(this.baseUrl);
  }

  tagProfiles(profileIds: number[], engagement: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/tag`, {
      profile_ids: profileIds,
      engagement
    });
  }
}
