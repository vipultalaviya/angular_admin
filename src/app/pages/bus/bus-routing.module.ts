import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {BusComponent} from "./bus.component";
import {BusCreateComponent} from "./bus-create.component";
import {BusViewComponent} from "./bus-view.component";
import {BusResolver} from "../../resolver/bus/bus.resolver";


const routes = [
    {
        path: '',
        component: BusComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Bus View',
            permission: 'read.buses'
        }
    },
    {
        path: 'create',
        component: BusCreateComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Bus Create',
            permission: 'create.buses'
        }
    },
    {
        path: ':id/view',
        component: BusViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            bus: BusResolver,
        },
        data: {
            title: 'Bus View',
            permissions: 'read.buses',
        }
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class BusRoutingModule {

}