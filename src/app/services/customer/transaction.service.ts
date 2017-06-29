import {Injectable} from "@angular/core";
import {AuthHttp} from "angular2-jwt";
import {environment} from "../../../environments/environment";
import {Router} from "@angular/router";
import {ToasterService} from "angular2-toaster";

@Injectable()
export class TransactionService {

    constructor(private http: AuthHttp, private router: Router, private toaster: ToasterService) {
    }

    customerTransactions() {
        return this.http.get(environment.api + 'customerTransactions').map((response) => response.json());
    }
}
