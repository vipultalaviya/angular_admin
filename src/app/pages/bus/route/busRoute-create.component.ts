import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";
import {AuthHttp} from "angular2-jwt";
import {BusRouteService} from "../../../services/bus/route/busRoute.service";

@Component({
    templateUrl: 'busRoute-create.component.html'
})

export class BusRouteCreateComponent {
    createForm: FormGroup;
    movieCreateErrors = {
        number: false,
        min_seats: false,
        routes: false,
    };
    createBusy: Subscription;

    constructor(private fb: FormBuilder, private toaster: ToasterService, private router: Router, private busRoute: BusRouteService, private http: AuthHttp) {

        this.createForm = fb.group({
            'number': ['', Validators.required],
            'min_seats': ['', Validators.required],
            'routes': ['', Validators.required],
        });
    }

    movieCreate() {
        if (this.createForm.valid) {
            this.createBusy = this.busRoute.create(this.createForm.value)
                .subscribe((response) => {
                    this.createForm.reset();
                    this.router.navigate(['/busRoutes']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.movieCreateErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    viewList() {
        this.router.navigate(['/busRoutes']).then(() => {
        });
    }
}