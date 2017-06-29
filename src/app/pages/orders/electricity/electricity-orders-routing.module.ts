import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../../services/auth/guard.service";
import {ElectricityOrdersComponent} from "./electricity-orders.component";

const routes = [
    {
        path: '',
        component: ElectricityOrdersComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Electricity Orders',
            permission: 'electricity-orders'
        }
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class ElectricityOrdersRoutingModule {

}