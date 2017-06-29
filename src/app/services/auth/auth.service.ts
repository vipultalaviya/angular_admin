import {Injectable} from "@angular/core";
import {tokenNotExpired} from "angular2-jwt";
import {Http, Response} from "@angular/http";
import {environment} from "../../../environments/environment";

@Injectable()
export class AuthService {

    constructor(private http: Http) {
    }

    loggedIn() {
        return tokenNotExpired('token');
    }

    attempt(credentials) {
        return this.http.post(environment.api + 'auth/login', credentials)
            .map((response: Response) => response.json());
    }
}