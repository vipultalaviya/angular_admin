import {Component, OnInit} from "@angular/core";
import {FormGroup, FormBuilder, Validators, FormControl, FormArray} from "@angular/forms";
import {ActivatedRoute, Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {RoleService} from "../../services/role/role.service";

@Component({
    templateUrl: 'role-create.component.html'
})
export class RoleCreateComponent implements OnInit {
    permissions;

    roleCreateForm: FormGroup;
    roleCreateErrors = {
        roleName: false,
        roleDescription: false,
    };
    roleCreateBusy: Subscription;

    constructor(private route: ActivatedRoute, private fb: FormBuilder, private roleService: RoleService, private toaster: ToasterService, private router: Router) {
    }

    ngOnInit() {
        this.route.data.subscribe((data) => {
            this.permissions = data['permissions'];

            this.roleCreateForm = this.fb.group({
                'roleName': ['', Validators.required],
                'roleDescription': ['', Validators.required],
                'permissionIds': this.fb.array([])
            });
        });
    }

    changePermissions(permissionId) {
        let currentPermissions = this.roleCreateForm.get('permissionIds') as FormArray;
        let index = currentPermissions.value.indexOf(permissionId);
        if (index > -1) {
            currentPermissions.removeAt(index);
        } else {
            currentPermissions.push(new FormControl(permissionId));
        }
    }

    roleCreate() {
        if (this.roleCreateForm.valid && this.roleCreateForm.get('permissionIds').value.length > 0) {
            this.roleCreateBusy = this.roleService.create(this.roleCreateForm.value)
                .subscribe((response) => {
                    this.roleCreateForm.reset();
                    this.router.navigate(['/roles']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.roleCreateErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

}