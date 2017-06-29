import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators, FormArray, FormControl} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Router} from "@angular/router";
import {MovieService} from "../../services/movie/movie.service";
import {Subscription} from "rxjs";
import {AuthHttp} from "angular2-jwt";

@Component({
    templateUrl: 'movie-create.component.html'
})

export class MovieCreateComponent {
    createForm: FormGroup;
    movieCreateErrors = {
        name: false,
        trailer: false,
        release: false,
        runtime: false,
        cover: false,
        summary: false,
        movieLanguageId: false
    };
    createBusy: Subscription;
    fileName: any;
    movieLanguages;
    movieGenres;
    date = new Date();

    private moviesUrl : string = "http://www.omdbapi.com/?t=veer";

    constructor(private fb: FormBuilder, private toaster: ToasterService, private router: Router, private movieService: MovieService, private http: AuthHttp) {
        // this.http.get(this.moviesUrl).map((res) => res.json()).subscribe((res) => {
        //    console.log(res);
        // });

        this.createForm = fb.group({
            'name': ['', Validators.required],
            'trailer': ['', Validators.required],
            'release': ['', Validators.required],
            'runtime': ['', Validators.required],
            'cover': [''],
            'summary': ['', Validators.required],
            'movieLanguageId': ['', Validators.required],
            'movieGenreIds': this.fb.array([])
        });
        this.movieService.movieLanguages().subscribe((movieLanguages) => {
            this.movieLanguages = movieLanguages;
        });

        this.movieService.movieGenres().subscribe((movieGenres) => {
            this.movieGenres = movieGenres;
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
        let currentPermissions = this.createForm.get('movieGenreIds') as FormArray;
        let index = currentPermissions.value.indexOf(movieGenreId);
        if (index > -1) {
            currentPermissions.removeAt(index);
        } else {
            currentPermissions.push(new FormControl(movieGenreId));
        }
    }

    movieCreate() {
        if (this.createForm.valid && this.createForm.get('movieGenreIds').value.length > 0) {
            this.createBusy = this.movieService.create(this.createForm.value, this.fileName)
                .subscribe((response) => {
                    this.createForm.reset();
                    this.router.navigate(['/movies']).then(() => {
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
        this.router.navigate(['/movies']).then(() => { });
    }
}