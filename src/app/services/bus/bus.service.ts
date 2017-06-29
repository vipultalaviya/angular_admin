import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {Observable} from "rxjs";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";
import {environment} from "../../../environments/environment";

@Injectable()
export class BusService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    routes() {
        return this.http.get(environment.api + 'routes').map(response => response.json());
    }

    buses(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'buses?page=' + page + '&perPage=' + perPage + '&search=' + search)
            .map(response => response.json());
    }

    create(data) {
        return this.http.post(environment.api +'bus/create', data).map((res) => res.json());
    }

    update(id, data) {
        return this.http.post(environment.api +'bus/' + id + '/update', data).map((res) => res.json());
    }
}
