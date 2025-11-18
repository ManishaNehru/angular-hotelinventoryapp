import { Component, OnInit } from '@angular/core';
import { RoomList } from '../rooms';
import { RoomsService } from '../services/rooms.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'hinvent-rooms-add',
  templateUrl: './rooms-add.component.html',
  styleUrls: ['./rooms-add.component.scss']
})
export class RoomsAddComponent implements OnInit {
room:RoomList={
  roomNumber:'',
  roomType: '',
  amenities: '',
  price:0,
  photos: '',
  checkinTime: new Date('11-Nov-2023'),
  checkoutTime:new Date('12-Nov-2023'),
  rating:0
}
successMsg:string ='';
  constructor(private roomService:RoomsService) { }

  ngOnInit(): void {
  }
  addRoom(roomsForm:NgForm){
  this.roomService.addRoom(this.room).subscribe(val =>{
    console.log('room data:',this.room);
  this.successMsg = 'Room Added successfully'
  roomsForm.resetForm({
    roomNumber:'',
    roomType: '',
    amenities: '',
    price:0,
    photos: '',
    checkinTime: new Date('11-Nov-2023'),
    checkoutTime:new Date('12-Nov-2023'),
    rating:0
  })
  })
  }
}
