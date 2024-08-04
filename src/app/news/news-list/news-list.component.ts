import { Component } from '@angular/core';

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.scss'
})
export class NewsListComponent {

  newsItems = [
    {
      title: 'NEB Notice: Re-totaling Application for Class 12',
      date: 'August 04, 2024',
      content: 'The Government of Nepal, National Examination Board Examination Control Office (Class 11 and 12), Sanothimi, Bhaktapur, published a notice for the information of all concerned that it has published the results of the regular/grade increment examinations of Class 12 conducted from 14th Baisakh to 26th Baisakh, 2081, as per the decision of the National Examination Board dated 18th Shrawan, 2081.',
      imageUrl: 'assets/images/admission_management.jpg'
    },
    {
      title: 'Grade 12 Grade Increment Exam Notice 2081 - NEB',
      date: 'August 04, 2024',
      content: 'Students who have participated in grade 12 regular examination and have secured a minimum D grade in all subjects and were either absent or got NG (Not Graded) are eligible to participate in the grade increment examination (Supplementary Examination).',
      imageUrl: 'assets/images/innovation.jpg'
    },
    {
      title: 'Grade 12 Results 2081 Published',
      date: 'August 04, 2024',
      content: 'The National Examination Board (NEB) has published the results of the Grade 12 Examination held from Baishakh 14, 2081 to Baishakh 26, 2081. The National Examination Board (NEB) has published the results of the Grade 12 Examination held from Baishakh 14, 2081 to Baishakh 26, 2081. The National Examination Board (NEB) has published the results of the Grade 12 Examination held from Baishakh 14, 2081 to Baishakh 26, 2081.',
      imageUrl: 'assets/images/admission_management.jpg'
    }
  ];

}
