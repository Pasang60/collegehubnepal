import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotFoundComponent } from './pages-layout/not-found/not-found.component';

const routes: Routes = [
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
  },
  {
    path: '404',
    component: NotFoundComponent
  },
  {
    path: '',
    loadChildren: () => import('./college-hub-home/college-hub-home.module').then(m => m.CollegeHubHomeModule)
  },
  {
    path: '**',
    redirectTo: '404',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
