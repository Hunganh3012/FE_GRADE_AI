import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

@NgModule({
  declarations: [
    // Shared components, pipes
  ],
  imports: [CommonModule],
  exports: [
    CommonModule
    // Export lại component dùng chung
  ]
})
export class SharedModule {}
