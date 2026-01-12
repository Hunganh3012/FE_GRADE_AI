import { NgModule, Optional, SkipSelf } from '@angular/core';

@NgModule({
  providers: [
    // AuthService, PaperService, AIService...
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import only in AppModule!');
    }
  }
}
