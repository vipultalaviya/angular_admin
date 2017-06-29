import {Component} from "@angular/core";
import {FormGroup, FormBuilder, Validators} from "@angular/forms";
import {ToasterService} from "angular2-toaster";
import {Router} from "@angular/router";
import {Subscription} from "rxjs";
import {AuthHttp} from "angular2-jwt";
import {EventService} from "../../services/event/event.service";

@Component({
    templateUrl: 'event-create.component.html'
})

export class EventCreateComponent {
    date: any;
    createForm: FormGroup;
    categories;
    createErrors = {
        name: false,
        categoryId: false,
        organizer: false,
        webSite: false,
        price: false,
        startDate: false,
        startTime: false,
        endDate: false,
        endTime: false,
        lat: false,
        lng: false,
        street: false,
        city: false,
        venue: false,
        description: false,
        mobile: false,
        image: false,
    };
    fileName: any;
    createBusy: Subscription;
    edDate: any;

    constructor(private fb: FormBuilder, private toaster: ToasterService, private router: Router, private eventService: EventService, private http: AuthHttp) {
        this.date = new Date();
        this.edDate = this.date.setDate(this.date.getDate()+1);
        this.createForm = fb.group({
            'name': ['', Validators.required],
            'categoryId': ['', Validators.required],
            'mobile': ['', [
                Validators.required,
                Validators.pattern(/^[0-9]{10}$/)
            ]
            ],
            'organizer': ['', Validators.required],
            'webSite': [''],
            'price': ['', Validators.required],
            'startDate': ['', Validators.required],
            'startTime': ['', Validators.required],
            'endDate': ['', Validators.required],
            'endTime': ['', Validators.required],
            'lat': ['', Validators.required],
            'lng': ['', Validators.required],
            'street': ['', Validators.required],
            'city': ['', Validators.required],
            'venue': ['', Validators.required],
            'description': ['', Validators.required],
            'image': [''],
        });

        this.eventService.categories().subscribe(categories => {
            this.categories = categories;
        });
    }

    fileEvent(fileInput: any) {
        let fileReader = new FileReader;

        fileReader.onloadend = (e) => {
            this.fileName = fileReader.result;
        };
        fileReader.readAsDataURL(fileInput.target.files[0]);
    }

    create() {
        if (this.createForm.valid) {
            this.createBusy = this.eventService.create(this.createForm.value, this.fileName)
                .subscribe((response) => {
                    this.createForm.reset();
                    this.router.navigate(['/events']).then(() => {
                        this.toaster.pop('success', 'Success !!!', response.message);
                    });
                }, (error) => {
                    if (error.status == 422) {
                        this.createErrors = JSON.parse(error._body).errors;
                    }
                });
        }
    }

    viewList() {
        this.router.navigate(['/events']).then(() => {
        });
    }
}