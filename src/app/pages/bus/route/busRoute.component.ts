import {Component, OnInit} from "@angular/core";
import {Subscription} from "rxjs";
import {FormGroup, FormBuilder} from "@angular/forms";
import {BusRouteService} from "../../../services/bus/route/busRoute.service";
@Component({
    templateUrl: 'busRoute.component.html',
})
export class BusRouteComponent implements OnInit {
    currentPage = 1;
    total;
    busRoutes;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private busRoute: BusRouteService, private fb: FormBuilder) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getBusRoutes(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getBusRoutes(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getBusRoutes(1);
    }

    getBusRoutes(page: number) {
        return this.busy = this.busRoute.busRoutes(page, this.itemsPerPage, this.form.get('search').value)
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.busRoutes = res.data
            });
    }
}