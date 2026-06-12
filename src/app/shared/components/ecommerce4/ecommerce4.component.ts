import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-ecommerce4',
  templateUrl: './ecommerce4.component.html',
  styleUrls: ['./ecommerce4.component.scss']
})
export class Ecommerce4Component implements OnInit {

  @ViewChild('ecom4')ecom4!:NgForm

  constructor(private snackbar : MatSnackBar) { }

  ngOnInit(): void {
  }

  OnSubmit(){
    if(this.ecom4.valid){
      this.ecom4.reset()

      this.OpenSnackbar(`Product Review submited successfully...`)
    }
  }
  

  OpenSnackbar(msg:string){
    this.snackbar.open(msg,'close',{
      duration:3000,
      verticalPosition:'top',
      horizontalPosition:'left'
    })
  }
}
