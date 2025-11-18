import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, FormArray, Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { BookingService } from './booking.service';
import { concatMap, exhaustMap, mergeMap, switchMap } from 'rxjs';
import { CustomValidator } from './validators/custom-validator';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'hinvent-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.scss']
})
export class BookingComponent implements OnInit {
  bookingForm!: FormGroup;
  constructor(private fb: FormBuilder,private bookingService:BookingService,private route:ActivatedRoute) { }

  ngOnInit(): void {
    const roomid = this.route.snapshot.paramMap.get('roomid');
    console.log("roomid:",roomid);
    this.bookingForm = this.fb.group({
      bookingId: [''],
      roomId:roomid,
      guestEmail: ['',{
        updateOn:'blur',
        validators:[Validators.required,Validators.email,CustomValidator.validateName,CustomValidator.validateSpecialChar('*')],
       },],
      checkinDate: [''],
      checkoutDate: [''],
      bookingStatus: [''],
      bookingAmount: [''],
      bookingDate: [''],
      mobileNumber: ['',{updateOn:'blur'}],
      guestName: ['',Validators.minLength(5)],
      address: this.fb.group({
        addressLine: ['',Validators.required],
        addressLine1: [''],
        city: [''],
        state: [''],
        country: [''],
        zipCode: [''],
      }),

      guests:this.fb.array([]),
      termsCondition:['',Validators.requiredTrue]

    })
    this.bookingData();
    // this.bookingForm.valueChanges.subscribe(value=>{
    //   console.log("valueOnChanges value:",value);
    // })

    this.bookingForm.valueChanges.pipe(
      exhaustMap(data=> this.bookingService.bookRoom(data))
    ).subscribe(val =>console.log('values submitted:',val))
  }

bookingData(){
  this.bookingForm.patchValue({
    bookingId: '',
    guestEmail: 'test@gmail.com',
    checkinDate: '',
    checkoutDate: '',
    bookingStatus: '',
    bookingAmount: '',
    bookingDate: '',
    mobileNumber: '',
    guestName: '',
    address: {
      addressLine: '',
      addressLine1: '',
      city: '',
      state: '',
      country: '',
      zipCode: '',
    },

    guests:[],
    termsCondition:false

  })
}

  addBooking() {
    console.log('Reactive form:', this.bookingForm.value);
    //getting disable control value also
    console.log('Reactive form raw value:', this.bookingForm.getRawValue())
    this.bookingForm.reset( {
      bookingId: '',
    roomId: 2,
    guestEmail: '',
    checkinDate: '',
    checkoutDate: '',
    bookingStatus: '',
    bookingAmount: '',
    bookingDate: '',
    mobileNumber: '',
    guestName: '',
    address: {
      addressLine: '',
      addressLine1: '',
      city: '',
      state: '',
      country: '',
      zipCode: '',
    },

    guests:[],
    termsCondition:false
  }
)
  }
 get guests(): FormArray{
  return this.bookingForm.get('guests') as FormArray;
 }
// create controls
 newGuests(){
 return this.fb.group({
  guestName: ['',Validators.required],
  age:['']
 })
 }

 addGuests(){
  this.guests.push(this.newGuests())
 }
removeGuest(i:number){
  this.guests.removeAt(i);
}

addPassport(){
  this.bookingForm.addControl('passport',new FormControl())
}
removePassport(){
  if(this.bookingForm.get('passport')){
    this.bookingForm.removeControl('passport')
  }
}

}
