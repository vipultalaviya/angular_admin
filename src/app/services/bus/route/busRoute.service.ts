import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {Observable} from "rxjs";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";
import {environment} from "../../../../environments/environment";

@Injectable()
export class BusRouteService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    busRoutes(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'busRoutes?page=' + page + '&perPage=' + perPage + '&search=' + search)
            .map(response => response.json());
    }

    create(data) {
        return this.http.post(environment.api +'busRoute/create', data).map((res) => res.json());
    }

    update(id, data) {
        return this.http.post(environment.api +'busRoute/' + id + '/update', data).map((res) => res.json());
    }
}
