import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {MovieGenresComponent} from "./movie-genres.component";
import {MovieGenresRoutingModule} from "./movie-genres-routing.module";
import {MovieGenresViewComponent} from "./movie-genres-view.component";

@NgModule({
    imports: [
        MovieGenresRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule
    ],
    declarations: [MovieGenresComponent, MovieGenresViewComponent],
})
export class MovieGenresModule {
}