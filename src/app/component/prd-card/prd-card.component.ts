import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Iproduct } from 'src/app/modals/product';
import { ProductService } from 'src/app/services/product.service';
import { SnakbarService } from 'src/app/services/snakbar.service';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-prd-card',
  templateUrl: './prd-card.component.html',
  styleUrls: ['./prd-card.component.scss']
})
export class PrdCardComponent implements OnInit {

  prddata! : Iproduct[]
  constructor(
    private prdservice : ProductService,
    private snkabar : SnakbarService,
    private matdilog : MatDialog
  ) { }

  ngOnInit(): void {
    this.prdservice.getdata().subscribe(res => {
      this.prddata = res
    })
  }

  trackbyfun(ind : number, prd : Iproduct){
    return prd.id
  }

  onRemove(id :string){
    this.matdilog.open(GetconfirmComponent, {
      width: '500px',
      disableClose : true,
      data : `Are you sure do you want to remove this product whoes id is ${id}`
    }).afterClosed().subscribe({
      next : res =>{
        if(res){
          this.prdservice.RemoveProduct(id).subscribe({
            next : res => {
              this.snkabar.OpenSnakbar(res.msg)
            },error : err => {
              console.log(err);
            }
          })
        }
      }
    })
  }

  onEdit(prd : Iproduct){
    this.prdservice.editproduct$.next(prd)
  }
}
