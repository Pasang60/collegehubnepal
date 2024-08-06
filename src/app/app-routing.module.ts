import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CollegeDetailComponent } from './colleges/college-detail/college-detail.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: ''
  },
  {
    path: '',
    loadChildren: () => import('./college-hub-home/college-hub-home.module').then(m => m.CollegeHubHomeModule)
  },
  {
    path: 'college',
    loadChildren: () => import('./colleges/colleges.module').then(m => m.CollegesModule)
  },
  {
    path: 'university',
    loadChildren: () => import('./universities/universities.module').then(m => m.UniversitiesModule)
  },
  {
    path: 'program',
    loadChildren: () => import('./programs/programs.module').then(m => m.ProgramsModule)
  },
  {
    path: 'news',
    loadChildren: () => import('./news/news.module').then(m => m.NewsModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
