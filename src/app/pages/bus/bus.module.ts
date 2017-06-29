import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {Ng2PaginationModule} from 'ng2-pagination';
import {BusComponent} from "./bus.component";
import {BusRoutingModule} from "./bus-routing.module";
import {BusService} from "../../services/bus/bus.service";
import {BusCreateComponent} from "./bus-create.component";
import {BusResolver} from "../../resolver/bus/bus.resolver";
import {BusViewComponent} from "./bus-view.component";


@NgModule({
    imports: [
        BusRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [BusComponent, BusCreateComponent, BusViewComponent],
    providers: [BusService, BusResolver]
})
export class BusModule {
}