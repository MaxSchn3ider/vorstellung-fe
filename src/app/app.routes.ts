import {RouterModule, Routes} from '@angular/router';
import {StartComponent} from "./start/start.component";
import {WerdegangComponent} from "./werdegang/werdegang.component";
import {FeedbackComponent} from "./feedback/feedback.component";
import {NgModule} from "@angular/core";

export const routes: Routes = [
  {path: '', component: StartComponent},
  {path: 'start', component: StartComponent},
  {path: 'werdegang', component: WerdegangComponent},
  {path: 'feedback', component: FeedbackComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutes{}
