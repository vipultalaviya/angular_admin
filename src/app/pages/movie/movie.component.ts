import {Component, OnInit} from "@angular/core";
import {Subscription} from "rxjs";
import {MovieService} from "../../services/movie/movie.service";
import {FormGroup, FormBuilder} from "@angular/forms";
@Component({
    templateUrl: 'movie.component.html',
})
export class MovieComponent implements OnInit {
    currentPage = 1;
    total;
    movies;
    busy: Subscription;
    form: FormGroup;
    itemsPerPage = 15;

    constructor(private movieService: MovieService, private fb: FormBuilder) {
        this.form = fb.group({
            'search': [''],
        });
    }

    ngOnInit() {
        this.getMovies(1);
    }

    onSubmit() {
        if (this.form.valid && this.form.value != "") {
            this.getMovies(1);
        }
    }

    resetData() {
        this.form = this.fb.group({
            'search': [''],
        });
        this.getMovies(1);
    }

    getMovies(page: number) {
        return this.busy = this.movieService.moviesPaginate(page, this.itemsPerPage, this.form.get('search').value)
            .subscribe((res) => {
                this.total = res.total;
                this.currentPage = res.current_page;
                this.movies = res.data
            });
    }
}