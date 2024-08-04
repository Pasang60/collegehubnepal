import { Component } from '@angular/core';
import * as Programs from '../../mock-data/programs.json';

@Component({
  selector: 'app-program-list',
  templateUrl: './program-list.component.html',
  styleUrl: './program-list.component.scss'
})
export class ProgramListComponent {
  programs = Programs.programs;

}
