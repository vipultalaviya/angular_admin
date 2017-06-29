import {NgModule} from "@angular/core";
import {ProfileComponent} from "./profile.component";
import {ProfileRoutingModule} from "./profile-routing.module";
import {ReactiveFormsModule} from "@angular/forms";
import {CommonModule} from "@angular/common";
import {BusyModule} from "angular2-busy";

@NgModule({
    imports: [
        ProfileRoutingModule,
        ReactiveFormsModule,
        CommonModule,
        BusyModule
    ],
    declarations: [ProfileComponent]
})
export class ProfileModule {
}