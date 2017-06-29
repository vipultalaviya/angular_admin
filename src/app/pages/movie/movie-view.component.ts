import {Component, OnInit} from "@angular/core";
import {ActivatedRoute, Router, Params} from "@angular/router";
import {FormBuilder, Validators, FormGroup, FormArray, FormControl} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Subscription} from "rxjs";
import {MovieService} from "../../services/movie/movie.service";
import {DomSanitizer} from "@angular/platform-browser";

@Component({
    templateUrl: 'movie-view.component.html'
})
export class MovieViewComponent implements OnInit {
    id;
    movie;
    updateForm: FormGroup;
    updateErrors = {
        name: false,
        trailer: false,
        release: false,
        runtime: false,
        cover: false,
        summary: false,
        movieLanguageId: false
    };
    updateBusy: Subscription;
    fileName: any;
    coverUrl;
    movieGenres;
    movieLanguages;
    detailUpdateForm = false;
    detailForm = true;
    movieShows = true;

    constructor(private route: ActivatedRoute,
                private fb: FormBuilder,
                private toaster: ToasterService,
                private router: Router,
                private movieService: MovieService,
                private sanitizer: DomSanitizer) {
        this.route.params.subscribe((params: Params) => {
            this.id = params['id'];
        });
    }

    ngOnInit() {
        this.movieService.movieLanguages().subscribe((movieLanguages) => {
            this.movieLanguages = movieLanguages;
        });

        this.movieService.movieGenres().subscribe((movieGenres) => {
            this.movieGenres = movieGenres;
        });

        this.route.data.subscribe((res) => {
            this.movie = res['movie'];
            this.movie.secureTrailer = this.sanitizer.bypassSecurityTrustResourceUrl(this.movie.trailer);
            
            this.updateForm = this.fb.group({
                'name': [this.movie.name, Validators.required],
                'trailer': [this.movie.trailer, Validators.required],
                'release': [this.movie.release, Validators.required],
                'runtime': [this.movie.runtime, Validators.required],
                'cover': [''],
                'summary': [this.movie.summary, Validators.required],
                'movieLanguageId': [this.movie.languageId, Validators.required],
                'movieGenreIds': this.fb.array(this.movie.genres.map((movieGenreId) => new FormControl(movieGenreId)))
            });
        });
    }

    fileEvent(fileInput: any) {
        let fileReader = new FileReader;
        fileReader.onloadend = (e) => {
            this.fileName = fileReader.result;
        };
        fileReader.readAsDataURL(fileInput.target.files[0]);
    }

    changePermissions(movieGenreId) {
        let currentPermissions = this.updateForm.get('movieGenreIds') as FormArray;
        let index = currentPermissions.value.indexOf(movieGenreId);
        if (index > -1) {
            currentPermissions.removeAt(index);
        } else {
            currentPermissions.push(new FormControl(movieGenreId));
        }
    }

    // Form Hide
    hideForm() {
        this.detailUpdateForm = true;
        this.detailForm = false;
        this.movieShows = false;
    }

    // Form Show
    showForm() {
        this.detailUpdateForm = false;
        this.detailForm = true;
        this.movieShows = true;
    }

    updateData() {
        if (this.updateForm.valid && this.updateForm.get('movieGenreIds').value.length > 0) {
            this.updateErrors = {
                name: false,
                trailer: false,
                release: false,
                runtime: false,
                cover: false,
                summary: false,
                movieLanguageId: false
            };
            this.updateBusy = this.movieService.update(this.id, this.updateForm.value, this.fileName)
                .subscribe((res) => {
                    this.router.navigate(['/movies']).then(() => {
                        this.toaster.pop('success', 'Success !!!', res.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.updateErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    viewList() {
        this.router.navigate(['/movies']).then(() => { });
    }

}