import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";

import {Ng2PaginationModule} from 'ng2-pagination';
import {OrdersRoutingModule} from "./orders-routing.module";
import {RechargeOrdersComponent} from "./rechage-orders.component";
import {MovieService} from "../../../services/movie/movie.service";


@NgModule({
    imports: [
        OrdersRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [RechargeOrdersComponent],
    providers: [MovieService],
})
export class RechargeOrdersModule {
}