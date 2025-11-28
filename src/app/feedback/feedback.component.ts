import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from "../inner/header/header.component";
import { RouterOutlet } from "@angular/router";
import { InputTextareaModule } from 'primeng/inputtextarea';
import { FormsModule } from '@angular/forms';
import { RatingModule } from 'primeng/rating';
import { ButtonModule } from 'primeng/button';
import { CarouselModule } from 'primeng/carousel';
import { HttpClient, HttpClientModule } from "@angular/common/http";

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [
    HeaderComponent,
    RouterOutlet,
    InputTextareaModule,
    FormsModule,
    RatingModule,
    ButtonModule,
    CarouselModule,
    HttpClientModule // Füge HttpClientModule hier hinzu
  ],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})



export class FeedbackComponent implements OnInit {
  // Variablen für die Bewertungseingabe
  value: number = 3;    // Initialisiere Bewertung mit 3
  submittedRating: number = 0;
  value2: string = '';   // Initialisiere Textbewertung als leeren String

  // Hier speichern wir die Bewertungen aus der Datenbank
  feedbackItems: any[] = [];

  // Optionale responsive Optionen für das Carousel (falls benötigt)
  responsiveOptions: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    // Daten aus der Datenbank holen
    this.http.get<any[]>('http://localhost:8080/ratings/getRatings').subscribe(data => {
      this.feedbackItems = data.map(item => ({
        username: item.username,
        rating: item.rating,
        description: item.description
      }));
    });

    // Responsive Optionen für das Carousel
    this.responsiveOptions = [
      {
        breakpoint: '1199px',
        numVisible: 1,
        numScroll: 1
      },
      {
        breakpoint: '991px',
        numVisible: 2,
        numScroll: 1
      },
      {
        breakpoint: '767px',
        numVisible: 1,
        numScroll: 1
      }
    ];
  }
}
