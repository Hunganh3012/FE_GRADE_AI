import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { LecturerRoutingModule } from './lecturer-routing.module';

@NgModule({
  declarations: [
    // RubricComponent, GradingComponent
  ],
  imports: [
    SharedModule,
    LecturerRoutingModule
  ]
})
export class LecturerModule {}
