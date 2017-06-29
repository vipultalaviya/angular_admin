import {Component, OnInit} from "@angular/core";
import {Subscription} from "rxjs";
import {FormGroup, FormBuilder} from "@angular/forms";
import {BusService} from "../../services/bus/bus.service";

@Component({
    templateUrl: 'bus.component.html',
})
export class BusComponent implements OnInit {
    currentPage = 1;
    total;
    buses;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private bus: BusService, private fb: FormBuilder) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getBuses(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getBuses(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getBuses(1);
    }

    getBuses(page: number) {
        return this.busy = this.bus.buses(page, this.itemsPerPage, this.form.get('search').value)
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.buses = res.data
            });
    }
}