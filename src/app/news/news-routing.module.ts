import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewsListComponent } from './news-list/news-list.component';
import { BaseComponent } from '../pages-layout/base/base.component';

const routes: Routes = [
  {
        path: '',
        component: BaseComponent,
        children: [
          { path: '', component: NewsListComponent },
        ]
      },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NewsRoutingModule { }
