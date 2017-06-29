import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {AdminService} from "../../services/admin/admin.service";
import {Subscription} from "rxjs";

@Component({
    templateUrl: 'admin-view.component.html'
})
export class AdminViewComponent implements OnInit {
    id;
    admin;
    roles;
    updateAdminForm: FormGroup;
    updateAdminErrors = {
        firstName: false,
        lastName: false,
        email: false,
        mobile: false,
        roleId: false,
        password: false
    };
    updateAdminBusy: Subscription;

    constructor(private route: ActivatedRoute, private fb: FormBuilder, private adminService: AdminService, private toaster: ToasterService, private router: Router) {

    }

    ngOnInit() {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });

        this.adminService.roles().subscribe((roles) => {
            this.roles = roles;
        });

        this.route.data.subscribe((data) => {
            this.admin = data['admin'];
            this.updateAdminForm = this.fb.group({
                'firstName': [this.admin.firstName, Validators.required],
                'lastName': [this.admin.lastName, Validators.required],
                'email': [this.admin.email, [
                    Validators.required,
                    Validators.pattern(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/)
                ]
                ],
                'mobile': [this.admin.mobile, [
                    Validators.required,
                    Validators.pattern(/^[789][0-9]{9}$/)
                ]
                ],
                'roleId': [this.admin.roleId, Validators.required]
            });
        });
    }

    updateAdmin() {
        if (this.updateAdminForm.valid) {
            this.updateAdminBusy = this.adminService.update(this.id, this.updateAdminForm.value)
                .subscribe((response) => {
                    this.router.navigate(['/admins']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.updateAdminErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    resetUpdateAdminForm() {
        this.updateAdminForm.patchValue(this.admin);
    }
}