import { Directive} from '@angular/core';
import { AbstractControl, NG_VALIDATORS, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[hinventEmailvalidator]',
  providers:[
    {
      provide:NG_VALIDATORS,
      useExisting:EmailvalidatorDirective,
      multi:true
    }
  ]
})
export class EmailvalidatorDirective implements Validator {

  constructor() { }

  validate(control: AbstractControl): ValidationErrors | null{
    // const emailValue = control.value as string;
    // if(emailValue.includes('test')){
    //   console.log("emailvalidator:",emailValue);
    //   return {
    //     invalidEmail:true
    //   }
    // }
    // return null;
    return this.forbiddenUsernameValidator(control);
  }


 forbiddenUsernameValidator(control: AbstractControl): ValidationErrors | null {
    const forbidden = /test/i.test(control.value); // Checks if the value contains "admin" (case-insensitive)
    return forbidden ? { 'forbiddenUsername': { value: control.value } } : null;
  }

}
