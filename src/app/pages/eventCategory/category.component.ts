import {Component, OnInit} from "@angular/core";
import {Subscription} from "rxjs";
import {FormGroup, FormBuilder} from "@angular/forms";
import {EventCategoryService} from "../../services/eventCategory/eventCategory.service";

@Component({
    templateUrl: 'category.component.html',
})
export class CategoryComponent implements OnInit {
    currentPage = 1;
    total;
    categories;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private categoryService: EventCategoryService, private fb: FormBuilder) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getCategories(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getCategories(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getCategories(1);
    }

    getCategories(page: number) {
        return this.busy = this.categoryService.categories(page, this.itemsPerPage, this.form.get('search').value)
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.categories = res.data
            });
    }
}