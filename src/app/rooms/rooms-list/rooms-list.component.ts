import { Component, Input, OnInit, Output,EventEmitter,ChangeDetectionStrategy, OnChanges, SimpleChanges, DoCheck } from '@angular/core';
import {RoomList} from '../rooms';


@Component({
  selector: 'hinvent-rooms-list',
  templateUrl: './rooms-list.component.html',
  styleUrls: ['./rooms-list.component.scss'],
  changeDetection:ChangeDetectionStrategy.OnPush,
})
export class RoomsListComponent implements OnInit,OnChanges,DoCheck {
 @Input('roomsParent') rooms:RoomList[]=[];
 @Output('selectRoomEvent') selectRoom = new EventEmitter<RoomList>();
 @Input() title:string = '';
 @Input() price = 0;

  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
   console.log('changes:',changes);
   if(changes['title']){
    this.title=changes['title'].currentValue.toUpperCase();
   }
  }

  ngOnInit(): void {
  }

  ngDoCheck(): void {
  console.log('changes on do check called');
  }
  sendRoomList(room:RoomList){
    this.selectRoom.emit(room);
  }

}
