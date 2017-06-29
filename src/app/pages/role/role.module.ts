import {NgModule} from "@angular/core";
import {RoleComponent} from "./role.component";
import {RoleRoutingModule} from "./role-routing.module";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {RoleService} from "../../services/role/role.service";
import {RoleCreateComponent} from "./role-create.component";
import {PermissionService} from "../../services/permission/permission.service";
import {PermissionResolver} from "../../services/permission/permission.resolver.service";
import {RoleViewComponent} from "./role-view.component";
import {RoleDetailResolver} from "../../services/role/role-detail.resolver.service";
import {Ng2PaginationModule} from 'ng2-pagination';

@NgModule({
    imports: [
        RoleRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [RoleComponent, RoleCreateComponent, RoleViewComponent],
    providers: [RoleService, PermissionService, PermissionResolver, RoleDetailResolver]
})
export class RoleModule {
}