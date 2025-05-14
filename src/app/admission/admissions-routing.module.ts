import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BaseComponent } from '../pages-layout/base/base.component';
import { NotFoundComponent } from '../pages-layout/not-found/not-found.component';
import { AdmissionListComponent } from './admission-list/admission-list.component';
import { AdmissionDetailComponent } from './admission-detail/admission-detail.component';

const routes: Routes = [
  {
      path: '',
      component: BaseComponent,
      children: [
        { path: '', component: AdmissionListComponent },
        { path: ':slug', component: AdmissionDetailComponent }
      ]
    },
    { path: '**', component: NotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdmissionsRoutingModule { }
