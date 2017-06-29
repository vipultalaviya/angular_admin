import {Component, OnInit} from "@angular/core";
import {Subscription} from "rxjs";
import {FormGroup, FormBuilder} from "@angular/forms";
import {environment} from "../../../../environments/environment";
import {Router} from "@angular/router";
import {AuthHttp} from "angular2-jwt";

@Component({
    templateUrl: 'electricity-orders.component.html',
})
export class ElectricityOrdersComponent implements OnInit {
    currentPage = 1;
    total;
    orders;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private fb: FormBuilder, private http: AuthHttp, private router: Router) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getOrders(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getOrders(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getOrders(1);
    }

    getOrders(page: number) {
        return this.busy = this.http.get(environment.api + 'electricity/orders?page=' + page + '&perPage=' + this.itemsPerPage + '&search=' + this.form.get('search').value)
            .map(response => response.json())
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.orders = res.data
            });
    }
}