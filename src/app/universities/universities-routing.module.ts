import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UniversityListComponent } from './university-list/university-list.component';
import { BaseComponent } from '../pages-layout/base/base.component';
import { UniversityDetailComponent } from './university-detail/university-detail.component';
import { NotFoundComponent } from '../pages-layout/not-found/not-found.component';

const routes: Routes = [
  {
    path: '',
    component: BaseComponent,
    children: [
      { path: '', component: UniversityListComponent },
      { path: ':slug', component: UniversityDetailComponent }
    ]
  },
  { path: '**', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UniversitiesRoutingModule { }
