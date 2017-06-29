import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {MovieGenresComponent} from "./movie-genres.component";
import {MovieGenresResolver} from "../../resolver/movieGenres/movieGenres.resolver";
import {MovieGenresViewComponent} from "./movie-genres-view.component";

const routes = [
    {
        path: '',
        component: MovieGenresComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Movie-Genres',
            permission: 'read.movie-genres'
        }
    },
    {
        path: ':id/view',
        component: MovieGenresViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            movieGenre: MovieGenresResolver
        },
        data: {
            title: 'Detail',
            permission: 'read.movie-genres'
        }
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
    providers: [MovieGenresResolver]
})
export class MovieGenresRoutingModule {

}