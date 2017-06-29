import {Component} from "@angular/core";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {AdminService} from "../../services/admin/admin.service";
import {Router} from "@angular/router";

@Component({
    templateUrl: 'admin-create.component.html'
})
export class AdminCreateComponent {
    roles;
    adminCreateForm: FormGroup;
    adminCreateErrors = {
        firstName: false,
        lastName: false,
        email: false,
        mobile: false,
        roleId: false,
        password: false
    };
    adminCreateBusy: Subscription;

    constructor(private fb: FormBuilder, private toaster: ToasterService, public adminService: AdminService, private router: Router) {
        adminService.roles().subscribe((roles) => {
            this.roles = roles;
        });

        this.adminCreateForm = fb.group({
            'firstName': ['', Validators.required],
            'lastName': ['', Validators.required],
            'email': ['', [
                Validators.required,
                Validators.pattern(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)
            ]
            ],
            'mobile': ['', [
                Validators.required,
                Validators.pattern(/^[789][0-9]{9}$/)
            ]
            ],
            'roleId': ['', Validators.required],
            'password': ['', Validators.required]
        });
    }

    adminCreate() {
        if (this.adminCreateForm.valid) {
            this.adminCreateBusy = this.adminService.create(this.adminCreateForm.value).subscribe((response) => {
                this.adminCreateForm.reset();
                this.router.navigate(['/admins']).then(() => {
                    this.toaster.pop('success', 'Success !!!', response.message);
                });
            }, (error) => {
                if (error.status == 422) {
                    this.adminCreateErrors = JSON.parse(error._body).errors;
                }
            });
        }
    }

}