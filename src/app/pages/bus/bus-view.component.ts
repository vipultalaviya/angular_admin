import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {BusService} from "../../services/bus/bus.service";
import {DomSanitizer} from "@angular/platform-browser";


@Component({
    templateUrl: 'bus-view.component.html'
})
export class BusViewComponent implements OnInit {
    id;
    bus;
    routes;
    updateForm: FormGroup;
    updateErrors = {
        numberPlate: false,
        busRouteId: false,
    };
    updateBusy: Subscription;
    updateDetail = false;
    viewDetail = true;

    constructor(private route: ActivatedRoute,
                private fb: FormBuilder,
                private busService: BusService,
                private toaster: ToasterService,
                private router: Router,
                private sanitizer: DomSanitizer) {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });

        this.busService.routes().subscribe((res) => {
            this.routes = res;
        });
    }

    ngOnInit() {
        this.route.data.subscribe((res) => {
            this.bus = res['bus'];
            this.updateForm = this.fb.group({
                "number": [this.bus.number, Validators.required],
                'busRouteId': [this.bus.busRouteId, Validators.required],
            });
        });
    }

    updateData() {
        if (this.updateForm.valid) {
            this.updateErrors = {
                numberPlate: false,
                busRouteId: false,
            };
            this.updateBusy = this.busService.update(this.id, this.updateForm.value)
                .subscribe((response) => {
                    this.router.navigate(['buses']).then(() => {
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
    }

    back() {
        this.updateDetail = false;
        this.viewDetail = true;
    }

    resetUpdateForm() {
        this.updateForm.patchValue(this.bus);
    }

    viewList() {
        this.router.navigate(['/buses']).then(() => {
        });
    }
}