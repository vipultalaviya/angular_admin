import {NgModule} from "@angular/core";
import {Routes, RouterModule} from "@angular/router";
import {AdminComponent} from "./admin.component";
import {AdminCreateComponent} from "./admin-create.component";
import {AuthGuard} from "../../services/auth/guard.service";
import {AdminViewComponent} from "./admin-view.component";
import {AdminDetailResolver} from "../../services/admin/admin-detail.resolver.service";

const routes: Routes = [
    {
        path: '',
        component: AdminComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Admin',
            permission: 'read.admins'
        }
    },
    {
        path: 'create',
        component: AdminCreateComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Admin Create',
            permission: 'create.admins'
        }
    },
    {
        path: ':id/view',
        component: AdminViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            admin: AdminDetailResolver
        },
        data: {
            title: 'Admin Detail',
            permission: 'read.admins'
        }
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AdminRoutingModule {

}