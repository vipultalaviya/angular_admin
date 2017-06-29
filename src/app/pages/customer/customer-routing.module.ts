import {NgModule} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {CustomerComponent} from "./customer.component";
import {CustomerViewComponent} from "./customer-view.component";
import {CustomerDetailResolver} from "../../services/customer/customer-detail.resolver.service";
import {CustomerTransactionViewComponent} from "./transaction/customer-transaction-view.component";
const routes: Routes = [
    {
        path: '',
        component: CustomerComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Customers',
            permission: 'read.customers'
        }
    },
    {
        path: ':id/view',
        component: CustomerViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            customer: CustomerDetailResolver
        },
        data: {
            title: 'Customer Detail',
            permission: 'read.customers'
        }
    },
    {
        path: ':id/transactions',
        component: CustomerTransactionViewComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Customer Transaction',
            permission: 'read.customer-transactions'
        }
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class CustomerRoutingModule {

}