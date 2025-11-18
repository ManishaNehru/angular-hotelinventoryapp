import { Directive ,ElementRef, HostListener, Input, OnInit, Renderer2} from '@angular/core';

@Directive({
  selector: '[hinventHover]'
})
export class HoverDirective implements OnInit {
  // color:string='red';
@Input() hinventHover:string='red';
  constructor(private element:ElementRef,private renderer:Renderer2) {
 
   }
   ngOnInit(): void {
    console.log('directive element',this.element.nativeElement)
    // this.element.nativeElement.style.backgroundColor = this.color;

    this.renderer.setStyle(
      this.element.nativeElement,'backgroundColor',this.hinventHover
    )
     
   }
   @HostListener('mouseenter') mouseenter(){
    this.renderer.setStyle(
      this.element.nativeElement,'backgroundColor','blue'
    )
   }

   @HostListener('mouseleave') mouseleave(){
    this.renderer.setStyle(
      this.element.nativeElement,'backgroundColor','white'
    )
   }

}
