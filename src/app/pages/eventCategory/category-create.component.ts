import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";
import {AuthHttp} from "angular2-jwt";
import {EventCategoryService} from "../../services/eventCategory/eventCategory.service";

@Component({
    templateUrl: 'category-create.component.html'
})

export class CategoryCreateComponent {
    createForm: FormGroup;
    createErrors = {
        name: false
    };
    createBusy: Subscription;

    constructor(private fb: FormBuilder, private toaster: ToasterService, private router: Router, private categoryService: EventCategoryService, private http: AuthHttp) {

        this.createForm = fb.group({
            'name': ['', Validators.required],
        });
    }

    create() {
        if (this.createForm.valid) {
            this.createBusy = this.categoryService.create(this.createForm.value)
                .subscribe((response) => {
                    this.createForm.reset();
                    this.router.navigate(['/eventCategories']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.createErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    viewList() {
        this.router.navigate(['/eventCategories']).then(() => {
        });
    }
}