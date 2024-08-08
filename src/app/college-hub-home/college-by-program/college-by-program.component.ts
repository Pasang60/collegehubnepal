import { Component } from '@angular/core';
import { programs } from '../../../assets/mock-data/programs-chips.json'

@Component({
  selector: 'app-college-by-program',
  templateUrl: './college-by-program.component.html',
  styleUrl: './college-by-program.component.scss'
})
export class CollegeByProgramComponent {
  programsData = programs

}
