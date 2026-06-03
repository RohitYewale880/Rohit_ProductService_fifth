import { Injectable } from '@angular/core';
import { Iproduct, Ires } from '../modals/product';
import { Observable, of } from 'rxjs';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnakbarService {

  constructor(
    private snakbar: MatSnackBar
  ) { }

  OpenSnakbar(msg: string) {
    this.snakbar.open(msg, 'close', {
      verticalPosition: 'top',
      horizontalPosition: 'right',
      duration: 3000
    })
  }
}
