import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";

import {Ng2PaginationModule} from 'ng2-pagination';
import {ElectricityOrdersRoutingModule} from "./electricity-orders-routing.module";
import {ElectricityOrdersComponent} from "./electricity-orders.component";

@NgModule({
    imports: [
        ElectricityOrdersRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [ElectricityOrdersComponent],

})
export class ElectricityOrdersModule {
}