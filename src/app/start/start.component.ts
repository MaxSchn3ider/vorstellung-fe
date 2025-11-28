import { Component, HostListener } from '@angular/core';
import { ImageModule } from "primeng/image";
import { TimelineModule } from 'primeng/timeline';
import { ProgressBarModule } from 'primeng/progressbar';
import { DecimalPipe } from "@angular/common";
import { CommonModule } from '@angular/common';
import {HttpClient, HttpClientModule} from "@angular/common/http";

@Component({
  selector: 'app-start',
  standalone: true,
  imports: [
    ImageModule,
    TimelineModule,
    ProgressBarModule,
    DecimalPipe,
    CommonModule,
    HttpClientModule
  ],
  templateUrl: './start.component.html',
  styleUrls: ['./start.component.css']
})
export class StartComponent {
  events: any[];
  progressValue: number;


  constructor() {

    this.events = [
      { status: 'Max Schneider', color: '#9C27B0' },
      { status: '19 Jahre alt', color: '#673AB7' },
      { status: 'Wohnort: Harsewinkel', color: '#607D8B' },
      { status: 'auszubildender Fachinformatiker für Anwendungsentwicklung', color: '#FF9800' },
      { status: 'Hobbies: Volleyball, Badminton, Gym, Autos', color: '#607D8B' }
    ];

    // Start und Enddatum
    const startDate = new Date('2023-08-07');
    const endDate = new Date('2026-01-31');
    const today = new Date();

    // Berechnung des % Fortschritts
    const totalDuration = endDate.getTime() - startDate.getTime();
    const completedDuration = today.getTime() - startDate.getTime();
    this.progressValue = Math.min((completedDuration / totalDuration) * 100, 100);
  }
}
