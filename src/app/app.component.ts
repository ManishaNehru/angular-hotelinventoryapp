import { AfterViewInit, Component,ElementRef,Inject,OnInit,ViewChild, ViewContainerRef } from '@angular/core';
import {RoomsComponent} from './rooms/rooms.component'
import { localStorageToken } from './localstorage.token';
import { InitService } from './init.service';
import {ConfigService} from '../app/services/config.service';
import {NavigationEnd, NavigationStart, Router} from '@angular/router'
import { filter } from 'rxjs';

@Component({
  selector: 'hinvent-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
 
  title = 'hotelinventoryapp';
  @ViewChild('roomsRender',{read:ViewContainerRef}) vcr! :ViewContainerRef
  @ViewChild('divRender',{static:true}) render!: ElementRef;
  

constructor(@Inject(localStorageToken) private storage:any,private initService:InitService ,private configservice:ConfigService,
private router:Router){
console.log('Init service response:',this.initService.config);
}

 ngOnInit() {
  // this.router.events.subscribe((e)=>{
  //   console.log("router events:",e);
  //  })

  this.router.events.pipe(
    filter(e => e instanceof NavigationStart)
  ).subscribe(e =>{
    console.log('Navigation Started:',e)
  })
  this.router.events.pipe(
    filter(e => e instanceof NavigationEnd)
  ).subscribe(e =>{
    console.log('Navigation Completed:',e)
  })

  this.storage.name ="Hilton Hotel";
 this.render.nativeElement.innerText = "Rooms details rendered" ;
 
}
   ngAfterViewInit(): void {
    // const roomsComp = this.vcr.createComponent(RoomsComponent);
    // roomsComp.instance.noOfRooms = 50;
    
  }
  
}





