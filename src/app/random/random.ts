import { Component, inject, input } from '@angular/core';
import { Random as RandomService } from '../services/random';

@Component({
  selector: 'app-random',
  imports: [],
  templateUrl: './random.html',
  styleUrl: './random.css'
})
export class Random {
  private randomService = inject(RandomService);

  max = input<number>(100);

  value: number | null = null;

  generate(): void {
    this.value = this.randomService.getRandom(this.max());
  }

  isLowerOrEqualHalf(): boolean {
    return this.value !== null && this.value <= 0.5 * this.max();
  }
}