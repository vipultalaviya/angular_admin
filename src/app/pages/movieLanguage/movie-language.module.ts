import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {MovieLanguageRoutingModule} from "./movie-language-routing.module";
import {MovieLanguageComponent} from "./movie-language.component";
import {MovieLanguageResolver} from "../../resolver/movieLanguage/movieLanguage.resolver";
import {MovieLanguageViewComponent} from "./movie-language-view.component";

@NgModule({
    imports: [
        MovieLanguageRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule
    ],
    declarations: [MovieLanguageComponent, MovieLanguageViewComponent],
    providers: [MovieLanguageResolver]
})
export class MovieLanguageModule {
}