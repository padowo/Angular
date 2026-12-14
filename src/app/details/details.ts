import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { MeasurementService } from '../services/measurement';
import { WeatherLocation } from '../models/weather-location';
import { Measurement } from '../models/measurement';

@Component({
  selector: 'app-details',
  imports: [
    RouterLink,
    MatCardModule,
    MatTableModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatDividerModule
  ],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private measurementService = inject(MeasurementService);

  id = signal<number | null>(null);
  location = signal<WeatherLocation | undefined>(undefined);
  measurements = signal<Measurement[]>([]);
  variant = signal<'v1' | 'v2'>('v1');

  displayedColumns: string[] = ['date', 'celsius'];

  ngOnInit(): void {
    this.subscribeToRouteParams();
  }

  private subscribeToRouteParams(): void {
    this.route.paramMap.subscribe(params => {
      const id = Number(params.get('id'));
      this.id.set(id);
      this.loadData(id);
    });
  }

  private loadData(id: number): void {
    this.measurementService.getLocation(id).subscribe(location => {
      this.location.set(location);
    });

    this.measurementService.getMeasurements(id).subscribe(measurements => {
      this.measurements.set(measurements);
    });
  }
}