import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  display: string = "o";
  firstnumber: number = 0;
  operator: string = "";
  waitingforsecondnumber: boolean = false;


  onNumberClick(value: string) {
    if (this.display == "error") {
      this.clear();
    } else if (this.display === "0" || this.waitingforsecondnumber) {
      this.display = value;
      this.waitingforsecondnumber = false;
    } else {
      this.display += value;
    }
  }

  clear() {
    this.display = "0";
    this.firstnumber = 0;
    this.operator = "";
    this.waitingforsecondnumber = false;
  }

onOperatorClick(operator: string) {
  console.log("Operator clicked:", operator);
  this.firstnumber = parseFloat(this.display);
  this.operator = operator;
  this.waitingforsecondnumber = true;
  }

  calculate() {
const secondnumber = parseFloat(this.display);
let result: number;
switch (this.operator) {
  case "+":
    result = this.firstnumber + secondnumber;
    break;
  case "-":
    result = this.firstnumber - secondnumber; 
    break;
  case "*":
    result = this.firstnumber * secondnumber;
    break;
  case "/":
    if (secondnumber === 0) {
      this.display = "error";
      return;
    }
    result = this.firstnumber / secondnumber;
    break;
  default:
    return;
}
this.display = result.toString();
this.operator = "";
this.waitingforsecondnumber=true;
  }

  deleteLastDigit() {
    if (this.display.length > 1) {
      this.display = this.display.slice(0, -1);
    } else {
      this.display = "0";
    }
  }

  addDecimal() {
    if(this.display === "error") {
      this.clear();
    }else{
      if (this.waitingforsecondnumber) {
        this.display = "0.";
        this.waitingforsecondnumber = false;
        return;
      }
    }
    if (!this.display.includes(".")) {
      this.display += ".";
    }
  }
}
