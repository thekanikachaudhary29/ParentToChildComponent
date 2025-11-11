import { Component } from '@angular/core';
import { ParentComponent } from './parent/parent.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ParentComponent],
  template: `<app-parent></app-parent>`,
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'practice-app';
}
