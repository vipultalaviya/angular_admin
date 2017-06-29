import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {MovieService} from "../../services/movie/movie.service";
import {MovieShowService} from "../../services/movieShow/movie-show.service";

@Component({
    templateUrl: 'movie-show-view.component.html'
})
export class MovieShowViewComponent implements OnInit {
    id;
    movieshow;
    movies;
    updateForm: FormGroup;
    updateErrors = {
        movieId: false,
        seats: false,
        dimension: false,
        price: false,
        sdate: false,
        stime: false
    };
    updateBusy: Subscription;

    constructor(private route: ActivatedRoute, private fb: FormBuilder, private toaster: ToasterService, private router: Router, private movieService: MovieService, private movieShowService: MovieShowService) {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });

    }

    public dimensions = [
        {id: 2, name: '2D'},
        {id: 3, name: '3D'},
        {id: 5, name: '5D'},
    ];

    ngOnInit() {

        this.movieService.movies().subscribe((movies) => {
            this.movies = movies;
        });
        this.route.data.subscribe((res) => {
            this.movieshow = res['movieshow'];
            this.updateForm = this.fb.group({
                'movieId': [this.movieshow.movieId, Validators.required],
                'sdate': [this.movieshow.sdate, Validators.required],
                'stime': [this.movieshow.stime, Validators.required],
                'seats': [this.movieshow.seats, Validators.required],
                'dimension': [this.movieshow.dimension, Validators.required],
                'price': [this.movieshow.price, Validators.required]
            });
        });
    }

    updateData() {
        if (this.updateForm.valid) {
            this.updateErrors = {
                movieId: false,
                seats: false,
                dimension: false,
                price: false,
                sdate: false,
                stime: false
            };
            this.updateBusy = this.movieShowService.update(this.id, this.updateForm.value)
                .subscribe((res) => {
                    this.router.navigate(['/movies/'+this.movieshow.movieId+'/view']).then(() => {
                        this.toaster.pop('success', 'Success !!!', res.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.updateErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    back(){
        this.router.navigate(['/movies/'+this.movieshow.movieId+'/view']).then(() => {});
    }
}