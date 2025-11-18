import { Component, OnInit } from '@angular/core';
import { CommentsService } from './comments.service';
import { ActivatedRoute } from '@angular/router';
import { map, pluck } from 'rxjs';
import { Comments } from './comments';

@Component({
  selector: 'hinvent-comments',
  templateUrl: './comments.component.html',
  styleUrls: ['./comments.component.scss']
})
export class CommentsComponent implements OnInit {
  comments:Comments[]=[];
  comments$= this.commentsService.getComments();
  //data from resolve guards
  // comment$ = this.activatedRoute.data.pipe(pluck('comment'));
   comment$ = this.activatedRoute.data.pipe(
    map((data=> data['comment']))
   )
  constructor(private commentsService:CommentsService,private activatedRoute:ActivatedRoute) { }

  ngOnInit(): void {
    // console.log(this.activatedRoute.snapshot.data['comment']);
    //fetching data using subscribe
  this.activatedRoute.data.subscribe(data =>{
     this.comments = data['comment']
    })
  }

}
