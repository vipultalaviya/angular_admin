import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {EventCategoryService} from "../../services/eventCategory/eventCategory.service";


@Component({
    templateUrl: 'category-view.component.html'
})
export class CategoryViewComponent implements OnInit {
    id;
    category;
    updateForm: FormGroup;
    updateErrors = {
        name: false,
    };
    updateBusy: Subscription;
    updateDetail = false;
    viewDetail = true;
    location = true;

    constructor(private route: ActivatedRoute, private fb: FormBuilder, private categoryService: EventCategoryService, private toaster: ToasterService, private router: Router) {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });
    }

    ngOnInit() {
        this.route.data.subscribe((res) => {
            this.category = res['category'];
            this.updateForm = this.fb.group({
                'name': [this.category.name, Validators.required],
            });
        });
    }

    updateData() {
        if (this.updateForm.valid) {
            this.updateErrors = {
                name: false
            };
            this.updateBusy = this.categoryService.update(this.id, this.updateForm.value)
                .subscribe((response) => {
                    this.router.navigate(['eventCategories/']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.updateErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    editValue() {
        this.updateDetail = true;
        this.viewDetail = false;
        this.location = false;
    }

    back() {
        this.location = true;
        this.updateDetail = false;
        this.viewDetail = true;
    }

    resetUpdateForm() {
        this.updateForm.patchValue(this.category);
    }

    viewList() {
        this.router.navigate(['/eventCategories']).then(() => {
        });
    }
}