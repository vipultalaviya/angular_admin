import {NgModule} from "@angular/core";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";
import {Ng2PaginationModule} from 'ng2-pagination';
import {CategoryRoutingModule} from "./category-routing.module";
import {EventCategoryService} from "../../services/eventCategory/eventCategory.service";
import {CategoryComponent} from "./category.component";
import {CategoryCreateComponent} from "./category-create.component";
import {CategoryResolver} from "../../resolver/eventCategory/category.resolver";
import {CategoryViewComponent} from "./category-view.component";


@NgModule({
    imports: [
        CategoryRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule,
        Ng2PaginationModule
    ],
    declarations: [CategoryComponent, CategoryCreateComponent, CategoryViewComponent ],
    providers: [EventCategoryService, CategoryResolver]
})
export class CategoryModule {
}