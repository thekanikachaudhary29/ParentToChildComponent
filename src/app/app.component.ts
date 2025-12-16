import { Component } from '@angular/core';
import { ParentComponent } from './parent/parent.component';
import { SchoolFormComponent } from './school-form/school-form.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent , SchoolFormComponent],
  template: `
  <app-parent></app-parent>
              <app-school-form></app-school-form>
              `,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'practice-app';
}
