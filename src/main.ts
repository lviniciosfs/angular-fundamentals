import { Component, signal, inject } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="registerForm" (ngSubmit)="send()">
      <input id="name" formControlName="name"/>
      <button type="submit">Send</button>
    </form>
  `,
})
export class App {
  fb = inject(FormBuilder)

  registerForm = this.fb.group({
    name: ['', [this.validador]]
  })

  cadastroForm = new FormGroup({
    name: new FormControl('')
  })
  
  ngOnInit(){
  }

  send(){
    console.log(this.registerForm.get('name')?.errors)
  }

  validador(control: AbstractControl, age: string){
    console.log(control)
    return {namerequired : true}
  }
}

bootstrapApplication(App);
