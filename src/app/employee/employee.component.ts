import { AfterViewInit, Component, OnInit,Self } from '@angular/core';
import { RoomsService } from '../rooms/services/rooms.service';
import { Observable, tap } from 'rxjs';

@Component({
  selector: 'hinvent-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.scss'],
  // providers:[RoomsService]
})
export class EmployeeComponent implements OnInit,AfterViewInit {
  empname:string = "Manisha";
  roomsAvailableCount$!: Observable<string>;
  // roomsAvailableCount!:string;
  constructor(private roomsService:RoomsService) { }

  ngOnInit(): void {
    
    this.roomsAvailableCount$ = this.roomsService.roomsAvailDetails$
    console.log("roomsAvailableCount:",this.roomsAvailableCount$ );
     this.roomsService.roomsAvailDetails$.pipe(
      tap(value => console.log('Value from observable:', value))
    ).subscribe();
  }
ngAfterViewInit(){
  this.roomsAvailableCount$ = this.roomsService.roomsAvailDetails$
  console.log("roomsAvailableCount after view:",this.roomsAvailableCount$ );
}
}
