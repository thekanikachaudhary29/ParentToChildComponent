// import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [FormsModule, ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.css'
})
export class ParentComponent {
  parentData: string = '';
  inputData: string = '';
  

  onSubmit() {
    this.parentData = this.inputData;
  }
}
