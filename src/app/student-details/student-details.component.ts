import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-details',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './student-details.component.html',
  styleUrl: './student-details.component.css'
})
export class StudentDetailsComponent {
@Input() studentData: any;
editedData: any;

@Output() sendToParent = new EventEmitter<any>();

sendDataBack() {
this.sendToParent.emit(this.studentData);
  }

  ngOnChanges() {
    this.editedData = { ...this.studentData };
  }
}
