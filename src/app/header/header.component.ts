import { AfterViewInit, Component, OnInit } from '@angular/core';
import { RoomsService } from '../rooms/services/rooms.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'hinvent-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit,AfterViewInit {
title:string = 'Rooms Booked';
roomsAvailableCount$!: Observable<string>;
  constructor(private roomsService:RoomsService) { }

  ngOnInit(): void {

    this.roomsAvailableCount$ = this.roomsService.roomsAvailDetails$
    console.log("roomsAvailableCount:",this.roomsAvailableCount$ );
  }
  ngAfterViewInit(){
   

  }
changeTitle(){
  console.log('title changed')
}
}
