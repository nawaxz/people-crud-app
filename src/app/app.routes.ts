import { Routes } from '@angular/router';
import { PeopleListComponent } from './people-list/people-list';
import { PeopleEditComponent } from './people-edit/people-edit';
import { PeopleDeleteComponent } from './people-delete/people-delete';

export const routes: Routes = [
  { path: '', component: PeopleListComponent },
  { path: 'edit/:id', component: PeopleEditComponent },
  { path: 'delete/:id', component: PeopleDeleteComponent },
];
