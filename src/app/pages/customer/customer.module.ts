import {NgModule} from "@angular/core";
import {CustomerRoutingModule} from "./customer-routing.module";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {CustomerComponent} from "./customer.component";
import {CustomerService} from "../../services/customer/customer.service";
import {CustomerViewComponent} from "./customer-view.component";
import {CustomerDetailResolver} from "../../services/customer/customer-detail.resolver.service";
import {CustomerTransactionViewComponent} from "./transaction/customer-transaction-view.component";
import {Ng2PaginationModule} from 'ng2-pagination';

@NgModule({
    imports: [
        CustomerRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [CustomerComponent, CustomerViewComponent, CustomerTransactionViewComponent],
    providers: [CustomerService, CustomerDetailResolver]
})
export class CustomerModule {
}