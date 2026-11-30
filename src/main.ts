import { Component, signal, inject } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { FormBuilder, FormGroup, FormControl, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { ChildComponent } from './app/child-component/child-component'

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, ChildComponent, NgTemplateOutlet],
  template: `
    <form [formGroup]="registerForm" (ngSubmit)="send()">
      <input id="name" formControlName="name"/>
      <button type="submit">Send</button>
    </form>
    <app-child-component>
      <button>Teste</button>
      <ng-template *ngTemplateOutlet="test"/>
      <ng-template #test>
        <button>Teste2</button>
      </ng-template>
    </app-child-component>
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
