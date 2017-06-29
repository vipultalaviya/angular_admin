import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {Ng2PaginationModule} from "ng2-pagination";
import {EventRoutingModule} from "./event-routing.module";
import {EventComponent} from "./event.component";
import {EventService} from "../../services/event/event.service";
import {EventCreateComponent} from "./event-create.component";
import {EventViewComponent} from "./event-view.component";
import {EventResolver} from "../../resolver/event/event.resolver";

@NgModule({
    imports: [
        EventRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule,
    ],
    declarations: [EventComponent, EventCreateComponent, EventViewComponent],
    providers: [EventService, EventResolver]
})
export class EventModule {
}