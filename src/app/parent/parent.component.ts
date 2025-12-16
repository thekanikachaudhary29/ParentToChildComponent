import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CommonModule, FormsModule, ChildComponent],
  templateUrl: './parent.component.html'
})
export class ParentComponent {
  inputData: string = '';
  parentData: string = '';
  receivedData: string = '';
  selectionMode: string = 'single';

  options = ['Apple', 'Banana', 'Mango', 'Orange'];
  selectedValues: string[] = [];

  onSubmit() {
    this.parentData = this.inputData;
  }

  messageReceived(event: string) {
    this.receivedData = event;
  }

  toggleMode() {
    this.selectionMode = this.selectionMode === 'single' ? 'multiple' : 'single';
  }

  onSelectChange(event: any) {
    const selected = Array.from(event.target.selectedOptions, (option: any) => option.value);
    this.selectedValues = selected;
  }
}
