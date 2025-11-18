import { AbstractControl } from "@angular/forms";

export class CustomValidator {
   static validateName(control:AbstractControl){
    let value = control.value as string;
    if(value.includes('test1')){
        return {
            invalidName:true
        }
    }
    return null
   }

   static validateSpecialChar(char:string){
    return (control:AbstractControl)=>{
     let value = control.value as string;
    if(value.includes(char)){
        return {
            invalidName:true
        }
    }
    return null   
    }
   }
}
