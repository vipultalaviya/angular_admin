import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {Subscription} from "rxjs";
import {environment} from "../../../../environments/environment";
import {AuthHttp} from "angular2-jwt";

@Component({
    templateUrl: 'customer-transaction-view.component.html'
})
export class CustomerTransactionViewComponent implements OnInit {
    id;
    transactions;
    currentPage = 1;
    total;
    busy: Subscription;
    itemsPerPage = 15;

    constructor(private route: ActivatedRoute, private router: Router, private http: AuthHttp,) {
    }

    ngOnInit() {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });
        this.getTransactions(1);
    }

    getTransactions(page: number, perPage: number = 15) {
        return this.busy = this.http.get(environment.api + 'customer/' + this.id + '/transactions?page=' + page + '&perPage=' + perPage)
            .map(response => response.json())
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.transactions = res.data
            });
    }
}