import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TableComponent } from './table/table.component';
import { HookComponent } from './hook/hook.component';
import { LifeComponent } from './life/life.component';
import { CopoComponent } from './copo/copo.component';
import { TmpformComponent } from './tmpform/tmpform.component';
import { HttpClientModule } from '@angular/common/http';
import { TestComponent } from './service/test/test.component';
import { UsdPipe } from './pipe/usd.pipe';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; 
import { MaterialModule } from './material.module';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    TableComponent,
    HookComponent,
    LifeComponent,
    CopoComponent,
    TmpformComponent,
    TestComponent,
    UsdPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    BrowserAnimationsModule,
    MaterialModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { 
 title='welcome'
 
  constructor(){
   
  }
}
