import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../../services/auth/guard.service";
import {RechargeOrdersComponent} from "./rechage-orders.component";


const routes = [
    {
        path: '',
        component: RechargeOrdersComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Recharge Orders',
            permission: 'recharge-orders'
        }
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class OrdersRoutingModule {

}