import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from 'src/app/modals/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';

@Component({
  selector: 'app-prd-form',
  templateUrl: './prd-form.component.html',
  styleUrls: ['./prd-form.component.scss']
})
export class PrdFormComponent implements OnInit {

  isineditmode : boolean = false
  @ViewChild('prdform') prdform! : NgForm
  editobj! : Iproduct
  constructor(
    private prdservice : ProductService,
    private snakbar : SnakbarService
  ) { }

  ngOnInit(): void {
    this.patchform()
  }

  addproduct(){
    if(this.prdform.valid){
      let newobj : Iproduct = {
        ...this.prdform.value, id : Date.now().toString()
      }
      this.prdservice.AddProduct(newobj).subscribe({
        next : res => {
          this.snakbar.OpenSnakbar(res.msg)
          this.prdform.reset()
        },
        error : err =>{
          console.log(err);
        }
      })
    }
  }

  patchform(){
    this.prdservice.editproduct$.subscribe(res => {
      this.isineditmode = true
      this.editobj = res
      this.prdform.form.patchValue(res)
    })
  }

  Updateprd(){
    if(this.prdform.valid){
      let Udpated_obj : Iproduct = {
        ...this.prdform.value, id : this.editobj.id
      }
      this.prdservice.UpdateProduct(Udpated_obj).subscribe({
        next : res => {
          this.snakbar.OpenSnakbar(res.msg)
          this.prdform.reset()
          this.isineditmode = false
        },
        error : err =>{
          console.log(err);
        }
      })
    }
  }
}
