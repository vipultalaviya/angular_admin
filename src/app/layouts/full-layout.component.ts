import {Component, OnInit} from "@angular/core";
import {Router} from "@angular/router";
import {UserService} from "../services/user/user.service";

@Component({
    selector: 'app-dashboard',
    templateUrl: './full-layout.component.html'
})
export class FullLayoutComponent implements OnInit {
    user;

    constructor(private router: Router, public userService: UserService) {
        userService.user.subscribe((user) => {
            this.user = user;
        });
    }

    public disabled: boolean = false;
    public status: {isopen: boolean} = {isopen: false};

    logout() {
        localStorage.removeItem('token');
        this.router.navigate(['login']).then();
    }

    public toggled(open: boolean): void {
        console.log('Dropdown is now: ', open);
    }

    public toggleDropdown($event: MouseEvent): void {
        $event.preventDefault();
        $event.stopPropagation();
        this.status.isopen = !this.status.isopen;
    }

    ngOnInit(): void {
    }
}
