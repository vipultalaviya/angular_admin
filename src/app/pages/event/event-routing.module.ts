import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {EventComponent} from "./event.component";
import {EventCreateComponent} from "./event-create.component";
import {EventViewComponent} from "./event-view.component";
import {EventResolver} from "../../resolver/event/event.resolver";

const routes = [
    {
        path: '',
        component: EventComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Events',
            permission: 'read.events'
        }
    },
    {
        path: 'create',
        component: EventCreateComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Event Create',
            permission: 'create.events'
        }
    },
    {
        path: ':id/view',
        component: EventViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            event: EventResolver,
        },
        data: {
            title: ' Event View',
            permissions: 'read.events',
        }
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class EventRoutingModule {

}