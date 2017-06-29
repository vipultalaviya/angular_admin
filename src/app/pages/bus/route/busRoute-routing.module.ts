import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {BusRouteComponent} from "./busRoute.component";
import {AuthGuard} from "../../../services/auth/guard.service";
import {BusRouteCreateComponent} from "./busRoute-create.component";
import {BusRouteViewComponent} from "./busRoute-view.component";
import {BusRouteResolver} from "../../../resolver/bus/route/busRoute.resolver";

const routes = [
    {
        path: '',
        component: BusRouteComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Bus Route',
            permission: 'read.bus-routes'
        }
    },
    {
        path: 'create',
        component: BusRouteCreateComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Bus Route Create',
            permission: 'create.bus-routes'
        }
    },
    {
        path: ':id/view',
        component: BusRouteViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            busRoute: BusRouteResolver,
        },
        data: {
            title: 'Bus Route View',
            permissions: 'read.bus-routes',
        }
    },
    // {
    //     path: ':id/show/create',
    //     component: MovieShowCreateComponent,
    //     canActivate: [AuthGuard],
    //     resolve: {
    //         movie: MovieResolver,
    //     },
    //     data: {
    //         title: 'Movie View',
    //         permissions: 'read.movies',
    //     }
    // }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class BusRouteRoutingModule {

}