import { Component } from '@angular/core'; // Importiert grundlegende Angular-Funktionalitäten
import { TimelineModule } from 'primeng/timeline'; // Importiert das Timeline-Modul von PrimeNG
import { CardModule } from 'primeng/card'; // Importiert das Card-Modul von PrimeNG
import { ButtonModule } from 'primeng/button'; // Importiert das Button-Modul von PrimeNG

// Interface zur Definition der Struktur eines Event-Objekts
interface EventItem {
  status?: string;
  date?: string;
  icon?: string;
  color?: string;
  image?: string;
}

// Definition der Komponente
@Component({
  selector: 'app-timeline', // Der Name des HTML-Tags, der diese Komponente repräsentiert
  standalone: true, // Standalone-Komponente (ohne Abhängigkeit von einem Modul)
  imports: [TimelineModule, CardModule, ButtonModule], // Die verwendeten PrimeNG-Module, die für diese Komponente benötigt werden
  templateUrl: './timeline.component.html', // Pfad zur HTML-Vorlage
  styleUrl: './timeline.component.css' // Pfad zur CSS-Datei für diese Komponente
})
export class TimelineComponent {
  events: EventItem[]; // Definiert ein Array von EventItem-Objekten

  // Der Konstruktor initialisiert die Event-Liste mit vordefinierten Werten
  constructor() {
    this.events = [
      { status: 'Altstadtschule Gütersloh', date: '2011 - 2015', icon: 'pi pi-shopping-cart', color: '#9C27B0'},
      { status: 'Evangelisch Stiftisches Gymnasium Gütersloh', date: '2015 - 2018', icon: 'pi pi-cog', color: '#673AB7'},
      { status: 'Abitur Harsewinkel', date: '2018 - 2023', icon: 'pi pi-shopping-cart', color: '#FF9800' },
      { status: 'Ferienjob Zumdiek', date: '2023', icon: 'pi pi-shopping-cart', color: '#FF9800' },
      { status: 'SAP Basis: Arvato systems', date: '16/10/2020', icon: 'pi pi-check', color: '#607D8B' },
      { status: 'DM_CAM_OPS: Arvato systems', date: '2018 - 2023', icon: 'pi pi-shopping-cart', color: '#FF9800' },
      { status: 'Heute', date: '2018 - 2023', icon: 'pi pi-shopping-cart', color: '#FF9800' }
    ];
  }
}

