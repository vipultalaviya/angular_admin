import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";

@Injectable()
export class MovieService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    movieLanguages() {
        return this.http.get(environment.api + 'movieLanguages').map((response) => response.json());
    }

    movieGenres() {
        return this.http.get(environment.api + 'movieGenres').map((response) => response.json());
    }

    movies() {
        return this.http.get(environment.api + 'movieLists').map((response) => response.json());
    }

    moviesPaginate(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'movies?page=' + page + '&perPage=' + perPage + '&search=' + search)
            .map(response => response.json());
    }

    searchMovies(search) {
        return this.http.get(environment.api + 'movies' + '?search='+search).map((response) => response.json());
    }

    admin(id) {
        return this.http.get(environment.api + 'movies/' + id + '/view')
            .map((response) => response.json())
            .catch((response: Response) => {
                if (response.status == 404) {
                    this.router.navigate(['admins']).then(() => {
                        this.toaster.pop('warning', 'Warning !!!', response.json().message)
                    });
                }
                return Observable.empty();
            });
    }

    create(data, fileName) {
        return this.http.post(environment.api + 'movies/create', {
            name: data.name,
            trailer: data.trailer,
            release: data.release,
            runtime: data.runtime,
            cover: fileName,
            summary: data.summary,
            movieGenreIds: data.movieGenreIds,
            movieLanguageId: data.movieLanguageId
        }).map((response) => response.json());
    }

    update(id, data, fileName) {
        return this.http.post(environment.api + 'movies/' + id + '/update', {
            name: data.name,
            trailer: data.trailer,
            release: data.release,
            runtime: data.runtime,
            cover: fileName,
            summary: data.summary,
            movieGenreIds: data.movieGenreIds,
            movieLanguageId: data.movieLanguageId
        }).map((response) => response.json());
    }

    createShow(data, movieId) {
        return this.http.post(environment.api + 'movies/'+movieId+'/show/create', data).map((response) => response.json());
    }
}
