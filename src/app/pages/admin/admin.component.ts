import {Component, OnInit} from "@angular/core";
import {AdminService} from "../../services/admin/admin.service";
import {FormGroup, FormBuilder} from "@angular/forms";
import {Subscription} from "rxjs";

@Component({
    templateUrl: 'admin.component.html'
})
export class AdminComponent implements OnInit {
    admins;
    currentPage = 1;
    total;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private adminService: AdminService, private fb: FormBuilder) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getAdmins(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getAdmins(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getAdmins(1);
    }

    getAdmins(page: number) {
        return this.busy = this.adminService.adminsPaginate(page, this.itemsPerPage, this.form.get('search').value)
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.admins = res.data
            });
    }
}