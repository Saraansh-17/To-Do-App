import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-component.html',
  styleUrls: ['./task-component.css'],
})
export class TaskComponent implements OnChanges {
  @Input() task: { name: string; date: string; completed?: boolean } | undefined;
  @Input() index: number | undefined;
  @Output() delete = new EventEmitter<number>();
  @Output() update = new EventEmitter<{ index: number; name: string; date: string }>();
  @Output() toggleComplete = new EventEmitter<number>();

  editMode = false;
  editName = '';
  editDate = '';

  ngOnChanges(changes: SimpleChanges) {
    if (this.task) {
      this.editName = this.task.name;
      this.editDate = this.task.date;
    }
  }

  startEdit() {
    this.editMode = true;
    if (this.task) {
      this.editName = this.task.name;
      this.editDate = this.task.date;
    }
  }

  save() {
    if (this.index !== undefined) {
      this.update.emit({ index: this.index, name: this.editName, date: this.editDate });
    }
    this.editMode = false;
  }

  cancel() {
    this.editMode = false;
    if (this.task) {
      this.editName = this.task.name;
      this.editDate = this.task.date;
    }
  }

  onDelete() {
    if (this.index !== undefined) this.delete.emit(this.index);
  }

  onToggle() {
    if (this.index !== undefined) {
      this.toggleComplete.emit(this.index);
      if (this.task && !this.task.completed) {
        alert('Task completed: ' + this.task.name);
      }
    }
  }
}
