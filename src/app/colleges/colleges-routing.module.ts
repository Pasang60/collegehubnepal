import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CollegeListComponent } from './college-list/college-list.component';
import { BaseComponent } from '../pages-layout/base/base.component';
import { CollegeDetailComponent } from './college-detail/college-detail.component';

const routes: Routes = [
  {
    path: '',
    component: BaseComponent,
    children: [
      { path: '', component: CollegeListComponent },
      { path: ':slug', component: CollegeDetailComponent }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CollegesRoutingModule { }
