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
    templateUrl: 'movie-genres.component.html',
})
export class MovieGenresComponent {
    movieGenres;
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

        this.busy = this.http.get(environment.api + 'movieGenres')
            .map((response) => response.json())
            .subscribe((movieGenres) => {
                this.movieGenres = movieGenres;
            });

    }

    genrescreate() {
        this.createBusy = this.http.post(environment.api + 'movieGenre/create', {
            name: this.createForm.value.name
        }).map((res) => res.json())
            .subscribe((res) => {
                this.createForm.reset();
                this.toaster.pop('success', 'Success !!!', res.message);
                this.busy = this.http.get(environment.api + 'movieGenres')
                    .map((response) => response.json())
                    .subscribe((movieGenres) => {
                        this.movieGenres = movieGenres;
                    });
            }, (error) => {
                if (error.status == 422) {
                    this.movieCreateErrors = JSON.parse(error._body).errors;
                }
            });
    }

}