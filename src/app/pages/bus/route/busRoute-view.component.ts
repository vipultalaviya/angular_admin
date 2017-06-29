import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {BusRouteService} from "../../../services/bus/route/busRoute.service";


@Component({
    templateUrl: 'busRoute-view.component.html'
})
export class BusRouteViewComponent implements OnInit {
    id;
    busRoute;
    updateForm: FormGroup;
    updateErrors = {
        number: false,
        min_seats: false,
        routes: false,
    };
    updateBusy: Subscription;
    updateDetail = false;
    viewDetail = true;
    location = true;

    constructor(private route: ActivatedRoute, private fb: FormBuilder, private busRouteService: BusRouteService, private toaster: ToasterService, private router: Router) {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });
    }

    ngOnInit() {
        this.route.data.subscribe((res) => {
            this.busRoute = res['busRoute'];
            this.updateForm = this.fb.group({
                'number': [this.busRoute.number, Validators.required],
                'min_seats': [this.busRoute.seats, Validators.required],
                'routes': [this.busRoute.locations.join(' - '), Validators.required],
            });
        });
    }

    updateData() {
        if (this.updateForm.valid) {
            this.updateErrors = {
                number: false,
                min_seats: false,
                routes: false,
            };
            this.updateBusy = this.busRouteService.update(this.id, this.updateForm.value)
                .subscribe((response) => {
                    this.router.navigate(['busRoutes/' + this.id + '/' + 'view']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.updateErrors = JSON.parse(error._body).errors;
                    }
                });

        }
    }

    editValue() {
        this.updateDetail = true;
        this.viewDetail = false;
        this.location = false;
    }

    back() {
        this.location = true;
        this.updateDetail = false;
        this.viewDetail = true;
    }

    resetUpdateForm() {
        this.updateForm.patchValue(this.busRoute);
    }

    viewList() {
        this.router.navigate(['/busRoutes']).then(() => {
        });
    }
}