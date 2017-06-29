import {NgModule} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {FullLayoutComponent} from "./layouts/full-layout.component";
import {LoginComponent} from "./pages/login/login.component";
import {AuthGuard} from "./services/auth/guard.service";
import {UserResolver} from "./resolver/user.resolver";

export const routes: Routes = [
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: '',
        redirectTo: 'profile',
        pathMatch: 'full'
    },
    {
        path: '',
        component: FullLayoutComponent,
        data: {
            title: 'Home'
        },
        resolve: {
            user: UserResolver
        },
        children: [
            {
                path: 'profile',
                loadChildren: './pages/profile/profile.module#ProfileModule'
            },
            {
                path: 'roles',
                loadChildren: './pages/role/role.module#RoleModule'
            },
            {
                path: 'admins',
                loadChildren: './pages/admin/admin.module#AdminModule'
            },
            {
                path: 'customers',
                loadChildren: './pages/customer/customer.module#CustomerModule'
            },
            {
                path: 'moviegenres',
                loadChildren: './pages/movieGenres/movie-genres.module#MovieGenresModule'
            },
            {
                path: 'movielanguages',
                loadChildren: './pages/movieLanguage/movie-language.module#MovieLanguageModule'
            },
            {
                path: 'movies',
                loadChildren: './pages/movie/movie.module#MovieModule'
            },
            {
                path: 'movieshows',
                loadChildren: './pages/movieShow/movie-show.module#MovieShowModule'
            },
            {
                path: 'busRoutes',
                loadChildren: './pages/bus/route/busRoute.module#BusRouteModule'
            },
            {
                path: 'buses',
                loadChildren: './pages/bus/bus.module#BusModule'
            },
            {
                path: 'eventCategories',
                loadChildren: './pages/eventCategory/category.module#CategoryModule'
            },
            {
                path: 'events',
                loadChildren: './pages/event/event.module#EventModule'
            },
            {
                path: 'recharge/orders',
                loadChildren: './pages/orders/recharge/recharge-orders.module#RechargeOrdersModule'
            },
            {
                path: 'electricity/orders',
                loadChildren: './pages/orders/electricity/electricity-orders.module#ElectricityOrdersModule'
            },
        ]
    }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule],
    providers: [AuthGuard],
})
export class AppRoutingModule {
}
