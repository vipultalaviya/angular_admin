import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {MovieShowViewComponent} from "./movie-show-view.component";
import {MovieShowResolver} from "../../resolver/movieShow/movie-show.resolver";


const routes = [
    {
        path: ':id/view',
        component: MovieShowViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            movieshow: MovieShowResolver,
        },
        data: {
            title: 'Movie Show View',
            permissions: 'read.movie-show',
        }
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class MovieShowRoutingModule {

}