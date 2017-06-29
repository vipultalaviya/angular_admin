import {Component, OnInit} from "@angular/core";
import {Subscription} from "rxjs";
import {RoleService} from "../../services/role/role.service";
import {FormGroup, FormBuilder} from "@angular/forms";

@Component({
    templateUrl: 'role.component.html'
})
export class RoleComponent implements OnInit {
    roles;
    currentPage = 1;
    total;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private roleService: RoleService, private fb: FormBuilder) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getRoles(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getRoles(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getRoles(1);
    }

    getRoles(page: number) {
        return this.busy = this.roleService.rolesPaginate(page, this.itemsPerPage, this.form.get('search').value)
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.roles = res.data
            });
    }
}