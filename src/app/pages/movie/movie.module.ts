import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {MovieComponent} from "./movie.component";
import {MovieRoutingModule} from "./movie-routing.module";
import {MovieService} from "../../services/movie/movie.service";
import {MovieCreateComponent} from "./movie-create.component";
import {MovieResolver} from "../../resolver/movie/movie.resolver";
import {MovieViewComponent} from "./movie-view.component";
import {Ng2PaginationModule} from 'ng2-pagination';
import {MovieShowCreateComponent} from "./movie-show-create.component";

@NgModule({
    imports: [
        MovieRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [MovieComponent, MovieCreateComponent, MovieViewComponent, MovieShowCreateComponent],
    providers: [MovieService, MovieResolver]
})
export class MovieModule {
}