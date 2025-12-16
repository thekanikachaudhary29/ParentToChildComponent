import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { StudentDetailsComponent } from '../student-details/student-details.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-school-form',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, StudentDetailsComponent, CommonModule],
  templateUrl: './school-form.component.html',
  styleUrl: './school-form.component.css'
})
export class SchoolFormComponent {

  submittedData: any = null;

  classes=['1st','2nd','3rd','4th','5th'];

  schoolForm = new FormGroup({
  studentName: new FormControl('',[Validators.required, Validators.maxLength(5)]),
  previousSchool: new FormControl('',[Validators.required, Validators.minLength(3)]),
  contactNumber: new FormControl('',
     [Validators.required,
       Validators.pattern('^[0-9]{10}$')]),
  class: new FormControl('',[Validators.required]),
  gender: new FormControl('',[Validators.required]),
  fatherName: new FormControl('',[Validators.required])
})

onSubmit() {
  if(this.schoolForm.invalid) {
    this.schoolForm.markAllAsTouched();
    return;
  }

  console.log("Submitted", this.schoolForm.value)
  // this.submittedData.set(this.schoolForm.value);
   this.submittedData = this.schoolForm.value;
  }

  onSave() {
    this.submittedData = {
    // ...this.submittedData,
    ...this.schoolForm.value,
    draft: true
  };
  }

  update() {
    this.schoolForm.reset();
    this.submittedData = null;
  }

  receiveDataFromChild(updatedData: any) {
   this.submittedData = updatedData;
  }
}
