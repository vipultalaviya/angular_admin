import {NgModule} from "@angular/core";
import {RouterModule} from "@angular/router";
import {AuthGuard} from "../../services/auth/guard.service";
import {CategoryComponent} from "./category.component";
import {CategoryCreateComponent} from "./category-create.component";
import {CategoryResolver} from "../../resolver/eventCategory/category.resolver";
import {CategoryViewComponent} from "./category-view.component";

const routes = [
    {
        path: '',
        component: CategoryComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Event Categories',
            permission: 'read.event-categories'
        }
    },
    {
        path: 'create',
        component: CategoryCreateComponent,
        canActivate: [AuthGuard],
        data: {
            title: 'Event Category Create',
            permission: 'create.event-categories'
        }
    },
    {
        path: ':id/view',
        component: CategoryViewComponent,
        canActivate: [AuthGuard],
        resolve: {
            category: CategoryResolver,
        },
        data: {
            title: ' Event Category View',
            permissions: 'read.event-categories',
        }
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule],
})
export class CategoryRoutingModule {

}