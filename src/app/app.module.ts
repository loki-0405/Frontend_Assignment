// app.module.ts - Angular 7/8 style
import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { PeopleListComponent } from './components/people-list/people-list.component';
import { PeopleEditComponent } from './components/people-edit/people-edit.component';
import { PeopleDeleteComponent } from './components/people-delete/people-delete.component';

import { routes } from './app.routes';

// Optional: Custom error handler for Angular 7/8
export class CustomErrorHandler implements ErrorHandler {
  handleError(error: any): void {
    console.error('Application error:', error);
    // Add your custom error handling here
  }
}

@NgModule({
  declarations: [
    AppComponent,
    PeopleListComponent,
    PeopleEditComponent,
    PeopleDeleteComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes)  // Configure routes here
  ],
  providers: [
    // For error handling in Angular 7/8
    { provide: ErrorHandler, useClass: CustomErrorHandler }
    
    // Add other providers as needed
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }