import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Router, Params, ActivatedRoute} from "@angular/router";
import {MovieService} from "../../services/movie/movie.service";
import {Subscription} from "rxjs";

@Component({
    templateUrl: 'movie-show-create.component.html'
})

export class MovieShowCreateComponent {
    movieId;
    createForm: FormGroup;
    movieErrors = {
        price : false,
        startTime: false,
        startDate: false,
        seats: false,
        dimension: false
    };
    createBusy: Subscription;
    movies;
    date = new Date();

    constructor(private fb: FormBuilder, private toaster: ToasterService, private router: Router,private route: ActivatedRoute, private movieService: MovieService) {
        this.route.params.subscribe((params: Params) => {
            this.movieId = params['id'];
        });

        this.createForm = fb.group({
            'price' : ['', Validators.required],
            'startTime': ['', Validators.required],
            'startDate': ['', Validators.required],
            'seats': ['', Validators.required],
            'dimension': ['', Validators.required],
        });
    }

    movieCreate() {
        if (this.createForm.valid) {
            this.createBusy = this.movieService.createShow(this.createForm.value, this.movieId)
                .subscribe((response) => {
                    this.createForm.reset();
                    this.router.navigate(['/movies/'+this.movieId +'/view']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.movieErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

}