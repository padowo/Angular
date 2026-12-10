import { Component } from '@angular/core';
import { Random } from './random/random';
import { List } from './list/list';

@Component({
  selector: 'app-root',
  imports: [Random, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title: string = 'Angular – podstawy';
  author: string = 'Jakub Sykuła, 53660';
}