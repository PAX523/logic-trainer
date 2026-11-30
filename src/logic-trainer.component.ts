import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-logic-trainer',
  encapsulation: ViewEncapsulation.ShadowDom,
  template: '<h1>Logic Trainer</h1>',
  changeDetection: ChangeDetectionStrategy.Eager,
  styles: [':host { display: block; }'],
})
export class LogicTrainerComponent {}
