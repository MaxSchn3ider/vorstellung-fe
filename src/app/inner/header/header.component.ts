import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { TabMenuModule } from 'primeng/tabmenu';
import {StartComponent} from "../../start/start.component";


@Component({
  selector: 'app-header',
  standalone: true,
  imports: [TabMenuModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      { label: 'START', icon: 'pi pi-home', routerLink: 'start'},
      { label: 'WERDEGANG', icon: 'pi pi-list', routerLink:  'werdegang'},
      { label: 'FEEDBACK', icon: 'pi pi-inbox', routerLink:  'feedback'}
    ]
  }

}
