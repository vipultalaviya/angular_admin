import {NgModule} from "@angular/core";
import {AdminCreateComponent} from "./admin-create.component";
import {AdminRoutingModule} from "./admin-routing.module";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {AdminService} from "../../services/admin/admin.service";
import {AdminComponent} from "./admin.component";
import {AdminViewComponent} from "./admin-view.component";
import {AdminDetailResolver} from "../../services/admin/admin-detail.resolver.service";
import {Ng2PaginationModule} from 'ng2-pagination';

@NgModule({
    imports: [
        AdminRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [AdminComponent, AdminCreateComponent, AdminViewComponent],
    providers: [AdminService, AdminDetailResolver]
})
export class AdminModule {
}