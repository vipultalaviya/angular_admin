import {NgModule} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {RoleComponent} from "./role.component";
import {AuthGuard} from "../../services/auth/guard.service";
import {RoleCreateComponent} from "./role-create.component";
import {RoleViewComponent} from "./role-view.component";
import {PermissionResolver} from "../../services/permission/permission.resolver.service";
import {RoleDetailResolver} from "../../services/role/role-detail.resolver.service";

const routes: Routes = [
    {
        path: '',
        component: RoleComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Roles',
            permission: 'read.roles'
        }
    },
    {
        path: 'create',
        component: RoleCreateComponent,
        canActivate: [AuthGuard],
        resolve: {
            permissions: PermissionResolver
        },
        data: {
            title: 'Role Create',
            permission: 'create.roles'
        }
    },
    {
        path: ':id/view',
        component: RoleViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            role: RoleDetailResolver,
            permissions: PermissionResolver
        },
        data: {
            title: 'Role View',
            permissions: 'read.roles',
        }
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class RoleRoutingModule {
}