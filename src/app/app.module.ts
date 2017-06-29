import {ErrorHandler, NgModule} from "@angular/core";
import {BrowserModule} from "@angular/platform-browser";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HashLocationStrategy, LocationStrategy} from "@angular/common";
import {Http, HttpModule, RequestOptions} from "@angular/http";
import {AppComponent} from "./app.component";
import {BsDropdownModule} from "ng2-bootstrap/dropdown";
import {TabsModule} from "ng2-bootstrap/tabs";
import {NAV_DROPDOWN_DIRECTIVES} from "./shared/nav-dropdown.directive";
import {ChartsModule} from "ng2-charts/ng2-charts";
import {SIDEBAR_TOGGLE_DIRECTIVES} from "./shared/sidebar.directive";
import {BreadcrumbsComponent} from "./shared/breadcrumb.component";
import {AppRoutingModule} from "./app.routing";
import {FullLayoutComponent} from "./layouts/full-layout.component";
import {LoginComponent} from "./pages/login/login.component";
import {AuthService} from "./services/auth/auth.service";
import "rxjs/add/operator/map";
import {UserService} from "./services/user/user.service";
import {AuthConfig, AuthHttp} from "angular2-jwt";
import {ToasterModule} from "angular2-toaster";
import {BusyModule} from "angular2-busy";
import {UserResolver} from "./resolver/user.resolver";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import * as Raven from "raven-js";
import {environment} from "../environments/environment";

Raven.config(environment.sentry_dsn, {
    environment: environment.env
}).install();

export class RavenErrorHandler implements ErrorHandler {
    handleError(err: any): void {
        if (environment.env != 'local') {
            Raven.captureException(err.originalError);
        }
    }
}

export function authHttpServiceFactory(http: Http, options: RequestOptions) {
    return new AuthHttp(new AuthConfig({
        tokenName: 'token',
        tokenGetter: (() => localStorage.getItem('token')),
        globalHeaders: [{'Content-Type': 'application/json'}],
        noJwtError: true
    }), http, options);
}

@NgModule({
    imports: [
        BrowserModule,
        BrowserAnimationsModule,
        FormsModule,
        ReactiveFormsModule,
        HttpModule,
        AppRoutingModule,
        BsDropdownModule.forRoot(),
        TabsModule.forRoot(),
        ChartsModule,
        ToasterModule,
        BusyModule
    ],
    declarations: [
        AppComponent,
        FullLayoutComponent,
        NAV_DROPDOWN_DIRECTIVES,
        BreadcrumbsComponent,
        SIDEBAR_TOGGLE_DIRECTIVES,
        LoginComponent
    ],
    providers: [{
        provide: LocationStrategy,
        useClass: HashLocationStrategy
    }, AuthService, UserService, {
        provide: AuthHttp,
        useFactory: authHttpServiceFactory,
        deps: [Http, RequestOptions]
    }, UserResolver, {
        provide: ErrorHandler,
        useClass: RavenErrorHandler
    }],
    bootstrap: [AppComponent]
})
export class AppModule {
}
