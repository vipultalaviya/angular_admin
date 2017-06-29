import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";
import {Response} from "@angular/http";
import {Observable} from "rxjs";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";

@Injectable()
export class RoleService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    roles(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'roles?page=' + page + '&perPage=' + perPage + '&search=' + search).map((response) => response.json());
    }

    rolesPaginate(page: number, perPage: number = 15, search: string = '') {
        return this.http.get(environment.api + 'roles?page=' + page + '&perPage=' + perPage + '&search=' + search).map((response) => response.json());
    }

    role(id) {
        return this.http.get(environment.api + 'roles/' + id + '/view')
            .map((response) => response.json())
            .catch((response: Response) => {
                if (response.status == 404) {
                    this.router.navigate(['roles']).then(() => {
                        this.toaster.pop('warning', 'Warning !!!', response.json().message);
                    });
                }
                return Observable.empty();
            });
    }

    create(data) {
        return this.http.post(environment.api + 'roles/create', data).map((response) => response.json());
    }

    update(id, data) {
        return this.http.patch(environment.api + 'roles/' + id + '/update', data).map((response) => response.json());
    }
}
