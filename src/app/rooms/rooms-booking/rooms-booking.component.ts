import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable, map } from 'rxjs';

@Component({
  selector: 'hinvent-rooms-booking',
  templateUrl: './rooms-booking.component.html',
  styleUrls: ['./rooms-booking.component.scss']
})
export class RoomsBookingComponent implements OnInit {
  id:number =0;
  // id$! :Observable<number>;
   //multi param

   id$ = this.route.paramMap.pipe(
    map(param =>param.get('id')
    
     ))
   

  constructor(private route:ActivatedRoute) { }

  ngOnInit(): void {

  //  this.route.params.subscribe(param=>
  //   console.log("param:",param));
  //for single param
  // this.id$ = this.route.params.pipe(
  //   map(param =>param['id']
    
  //    ))
  

}
}
