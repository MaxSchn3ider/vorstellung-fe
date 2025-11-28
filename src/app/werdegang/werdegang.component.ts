import { Component } from '@angular/core';

import {TimelineComponent} from "../inner/timeline/timeline.component";

@Component({
  selector: 'app-werdegang',
  standalone: true,
    imports: [
        TimelineComponent
    ],
  templateUrl: './werdegang.component.html',
  styleUrl: './werdegang.component.css'
})
export class WerdegangComponent {

}
