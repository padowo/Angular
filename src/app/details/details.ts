import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MeasurementService } from '../services/measurement';
import { WeatherLocation } from '../models/weather-location';
import { Measurement } from '../models/measurement';

@Component({
  selector: 'app-details',
  imports: [RouterLink],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class DetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private measurementService = inject(MeasurementService);

  id = signal<number | null>(null);
  location = signal<WeatherLocation | undefined>(undefined);
  measurements = signal<Measurement[]>([]);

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