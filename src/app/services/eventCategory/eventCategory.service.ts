import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";
import {environment} from "../../../environments/environment";

@Injectable()
export class EventCategoryService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    categories(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'eventCategories?page=' + page + '&perPage=' + perPage + '&search=' + search)
            .map(response => response.json());
    }

    create(data) {
        return this.http.post(environment.api + 'eventCategory/create', data).map((res) => res.json());
    }

    update(id, data) {
        return this.http.post(environment.api + 'eventCategory/' + id + '/update', data).map((res) => res.json());
    }
}
