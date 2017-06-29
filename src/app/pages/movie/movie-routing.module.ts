import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {MovieComponent} from "./movie.component";
import {MovieCreateComponent} from "./movie-create.component";
import {MovieViewComponent} from "./movie-view.component";
import {MovieResolver} from "../../resolver/movie/movie.resolver";
import {MovieShowCreateComponent} from "./movie-show-create.component";

const routes = [
    {
        path: '',
        component: MovieComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Movies',
            permission: 'read.movies'
        }
    },
    {
        path: 'create',
        component: MovieCreateComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Movie Create',
            permission: 'create.movies'
        }
    },
    {
        path: ':id/view',
        component: MovieViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            movie: MovieResolver,
        },
        data: {
            title: 'Movie View',
            permissions: 'create.movie-shows',
        }
    },
    {
        path: ':id/show/create',
        component: MovieShowCreateComponent,
        canActivate: [AuthGuard],
        resolve: {
            movie: MovieResolver,
        },
        data: {
            title: 'Movie View',
            permissions: 'read.movies',
        }
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class MovieRoutingModule {

}