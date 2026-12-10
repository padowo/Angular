import { Component } from '@angular/core';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class List {
  items: string[] = [];

  addItem(text: string): void {
    const value = text.trim();
    if (value) {
      this.items.push(value);
    }
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
  }
}