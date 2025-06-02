import { Component } from '@angular/core';
import { ProfileManagerComponent } from './pages/profile-manager/profile-manager.component';

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [ProfileManagerComponent],
  template: `<app-profile-manager />`
})
export class AppComponent {
  title = 'klaviyo-manager';
}
