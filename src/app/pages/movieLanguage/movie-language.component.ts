import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {Subscription} from "rxjs";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";
import "rxjs/add/operator/catch";
import "rxjs/add/operator/map";
import {ToasterService} from "angular2-toaster";
import {Router} from "@angular/router";

@Component({
    templateUrl: 'movie-language.component.html',
})
export class MovieLanguageComponent {
    movieLanguages;
    busy: Subscription;
    createForm: FormGroup;
    movieCreateErrors = {
        name: false
    };
    createBusy: Subscription;

    constructor(private fb: FormBuilder, private toaster: ToasterService, private router: Router, private http: AuthHttp) {
        this.createForm = fb.group({
            'name': ['', Validators.required],
        });

        this.busy = this.http.get(environment.api + 'movieLanguages')
            .map((response) => response.json())
            .subscribe((movieLanguages) => {
                this.movieLanguages = movieLanguages;
            });
    }

    create() {
        this.createBusy = this.http.post(environment.api + 'movieLanguage/create', {
            name: this.createForm.value.name
        }).map((res) => res.json())
            .subscribe((res) => {
                this.createForm.reset();
                this.toaster.pop('success', 'Success !!!', 'Movie Language created successfully');
                this.busy = this.http.get(environment.api + 'movieLanguages')
                    .map((response) => response.json())
                    .subscribe((movieLanguages) => {
                        this.movieLanguages = movieLanguages;
                    });
            }, (error) => {
                if (error.status == 422) {
                    this.movieCreateErrors = JSON.parse(error._body).errors;
                }
            });
    }

}