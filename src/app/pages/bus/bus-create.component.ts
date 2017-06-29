import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";
import {AuthHttp} from "angular2-jwt";
import {BusService} from "../../services/bus/bus.service";


@Component({
    templateUrl: 'bus-create.component.html'
})

export class BusCreateComponent {
    createForm: FormGroup;
    createErrors = {
        number: false,
        busRouteId: false,
    };
    routes;
    createBusy: Subscription;

    constructor(private fb: FormBuilder, private toaster: ToasterService, private router: Router, private busService: BusService, private http: AuthHttp) {
        this.busService.routes().subscribe((res) => {
           this.routes = res;
        });
        this.createForm = fb.group({
            'number': ['', Validators.required],
            'busRouteId': ['', Validators.required],
        });


    }

    create() {
        if (this.createForm.valid) {
            this.createBusy = this.busService.create(this.createForm.value)
                .subscribe((response) => {
                    this.createForm.reset();
                    this.router.navigate(['/buses']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.createErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    viewList() {
        this.router.navigate(['/buses']).then(() => {
        });
    }
}