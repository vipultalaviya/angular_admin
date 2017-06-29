import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Params, Router} from "@angular/router";
import {FormBuilder, FormGroup, Validators, FormControl, FormArray} from "@angular/forms";
import {RoleService} from "../../services/role/role.service";
import {Subscription} from "rxjs";
import {ToasterService} from "angular2-toaster";

@Component({
    templateUrl: 'role-view.component.html'
})

export class RoleViewComponent implements OnInit {
    id;
    role;
    permissions;
    updateRoleForm: FormGroup;
    updateRoleErrors = {
        displayName: false,
        roleName: false,
        description: false
    };
    updateRoleBusy: Subscription;

    constructor(private route: ActivatedRoute, private fb: FormBuilder, private roleService: RoleService, private toaster: ToasterService, private router: Router) {
    }

    ngOnInit() {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });

        this.route.data.subscribe((data) => {
            this.role = data['role'];
            this.permissions = data['permissions'];
            this.updateRoleForm = this.fb.group({
                'displayName': [this.role.displayName, Validators.required],
                'description': [this.role.description, Validators.required],
                'permissionIds': this.fb.array(this.role.permissions.map((permissionId) => new FormControl(permissionId)))
            });
        });
    }

    changePermissions(permissionId) {
        let currentPermissions = this.updateRoleForm.get('permissionIds') as FormArray;
        let index = currentPermissions.value.indexOf(permissionId);
        if (index > -1) {
            currentPermissions.removeAt(index);
        } else {
            currentPermissions.push(new FormControl(permissionId));
        }
    }

    updateRole() {
        if (this.updateRoleForm.valid && this.updateRoleForm.get('permissionIds').value.length > 0) {
            this.updateRoleBusy = this.roleService.update(this.id, this.updateRoleForm.value)
                .subscribe((response) => {
                    this.router.navigate(['roles']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.updateRoleErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    resetUpdateRoleForm() {
        this.updateRoleForm.patchValue(this.role)
    }
}