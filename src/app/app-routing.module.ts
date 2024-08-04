import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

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
    path: 'colleges',
    loadChildren: () => import('./colleges/colleges.module').then(m => m.CollegesModule)
  },
  {
    path: 'universities',
    loadChildren: () => import('./universities/universities.module').then(m => m.UniversitiesModule)
  },
  {
    path: 'programs',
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
