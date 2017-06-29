import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {MovieLanguageComponent} from "./movie-language.component";
import {MovieLanguageResolver} from "../../resolver/movieLanguage/movieLanguage.resolver";
import {MovieLanguageViewComponent} from "./movie-language-view.component";

const routes = [
    {
        path: '',
        component: MovieLanguageComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Movie-Language',
            permission: 'read.movie-languages'
        }
    },
    {
        path: ':id/view',
        component: MovieLanguageViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            movieLanguage: MovieLanguageResolver
        },
        data: {
            title: 'Detail',
            permission: 'read.movie-languages'
        }
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
    // providers: []
})
export class MovieLanguageRoutingModule {

}