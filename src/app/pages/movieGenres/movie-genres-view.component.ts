import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";

@Component({
    templateUrl: 'movie-genres-view.component.html'
})
export class MovieGenresViewComponent implements OnInit {
    id;
    genres;
    updateForm: FormGroup;
    updateErrors = {
        name: false
    };
    updateBusy: Subscription;
    updateDetail = false;
    viewDetail = true;

    constructor(private route: ActivatedRoute, private fb: FormBuilder, private toaster: ToasterService, private router: Router, private http: AuthHttp) {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });
    }

    ngOnInit() {
        this.route.data.subscribe((res) => {
            this.genres = res['movieGenre'];
            this.updateForm = this.fb.group({
                'name': [this.genres.name, Validators.required],
            });
        });
    }

    updateData() {
        if (this.updateForm.valid) {
            this.updateErrors = {
                name: false
            };
            this.updateBusy = this.http.post(environment.api + 'movieGenre/' + this.id + '/update', {
                id: this.id,
                name: this.updateForm.get('name').value
            }).map((res) => res.json())
                .subscribe((res) => {
                    this.router.navigate(['/moviegenres']).then(() => {
                        this.toaster.pop('success', 'Success !!!', res.message);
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
        this.updateForm.patchValue(this.genres);
    }

    viewList() {
        this.router.navigate(['/moviegenres']).then(() => { });
    }
}