import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Input() childMessage: string = '';           
  @Input() selectedItems: string[] = [];        
  @Output() notifyParent = new EventEmitter<string>(); 

  childData: string = '';

  sendMessage() {
    this.notifyParent.emit(this.childData);
  }
}
