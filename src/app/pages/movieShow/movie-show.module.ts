import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {MovieShowRoutingModule} from "./movie-show-routing.module";
import {MovieShowService} from "../../services/movieShow/movie-show.service";
import {MovieService} from "../../services/movie/movie.service";
import {MovieShowViewComponent} from "./movie-show-view.component";
import {MovieShowResolver} from "../../resolver/movieShow/movie-show.resolver";
import {Ng2PaginationModule} from "ng2-pagination";

@NgModule({
    imports: [
        MovieShowRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [MovieShowViewComponent],
    providers: [MovieShowService, MovieService, MovieShowResolver]
})
export class MovieShowModule {
}