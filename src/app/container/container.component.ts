import { Component, OnInit ,ContentChild,AfterContentInit, Host} from '@angular/core';
import {EmployeeComponent} from '../employee/employee.component'
import { RoomsService } from '../rooms/services/rooms.service';

@Component({
  selector: 'hinvent-container',
  templateUrl: './container.component.html',
  styleUrls: ['./container.component.scss'],
  providers:[RoomsService]
})
export class ContainerComponent implements OnInit,AfterContentInit {
@ContentChild(EmployeeComponent) employee!:EmployeeComponent;
  constructor(@Host() private roomservice :RoomsService) { }

  ngOnInit(): void {
  }

ngAfterContentInit(): void {
  console.log("content view employee name:",this.employee.empname);
  this.employee.empname = 'Hema'
}
}
