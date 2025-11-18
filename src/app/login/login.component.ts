import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from './login.service';

@Component({
  selector: 'hinvent-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
 email:string = '';
 password:string = '';
  constructor(private route:Router,private loginService:LoginService) { }

  ngOnInit(): void {
  }
 login(){
  // if(this.email === 'admin@gmail.com' && this.password==='admin'){
    console.log('login function called');
    // alert('login successfully')
    // this.route.navigateByUrl('/rooms/add')
  // }
 
  if(this.loginService.login(this.email,this.password)){
    this.route.navigate(['rooms'])
  }
  
 }
}
