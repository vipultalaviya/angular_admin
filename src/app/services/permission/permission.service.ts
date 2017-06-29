import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";

@Injectable()
export class PermissionService {

    constructor(private http: AuthHttp) {
    }

    permissions() {
        return this.http.get(environment.api + 'permissions').map((response) => response.json());
    }
}