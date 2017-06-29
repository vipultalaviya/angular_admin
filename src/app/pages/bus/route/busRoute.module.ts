import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {Ng2PaginationModule} from 'ng2-pagination';
import {BusRouteRoutingModule} from "./busRoute-routing.module";
import {BusRouteComponent} from "./busRoute.component";
import {BusRouteService} from "../../../services/bus/route/busRoute.service";
import {BusRouteCreateComponent} from "./busRoute-create.component";
import {BusRouteResolver} from "../../../resolver/bus/route/busRoute.resolver";
import {BusRouteViewComponent} from "./busRoute-view.component";



@NgModule({
    imports: [
        BusRouteRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [BusRouteComponent, BusRouteCreateComponent, BusRouteViewComponent],
    providers: [BusRouteService, BusRouteResolver]
})
export class BusRouteModule {
}