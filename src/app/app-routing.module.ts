import { NgModule } from '@angular/core';
import { Routes, RouterModule, PreloadAllModules } from '@angular/router';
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
    path: 'events',
    loadChildren: () => import('./college-hub-home/events/events.module').then(m => m.EventsModule)
  },
  {
    path: 'admission',
    loadChildren: () => import('./admission/admissions.module').then(m => m.AdmissionsModule)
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
    redirectTo: '',
    pathMatch: 'full'
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {preloadingStrategy: PreloadAllModules, useHash: false, scrollPositionRestoration: 'enabled'})
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
