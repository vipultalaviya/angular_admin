import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";

@Injectable()
export class MovieShowService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    movieshows(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'movieShows?page=' + page + '&perPage=' + perPage + '&search=' + search).map((response) => response.json());
    }

    view(id) {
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

    update(id, data) {
        return this.http.post(environment.api + 'movieShows/' + id + '/update', data).map((response) => response.json());
    }
}
