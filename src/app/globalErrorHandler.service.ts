import { ErrorHandler } from "@angular/core";

export class GlobalErrorHandler implements ErrorHandler{

   handleError(error: any): void{
    console.log("globalErrors occured:",error);
    // alert("something went wrong!")
   }  
}