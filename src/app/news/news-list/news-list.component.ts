import { Component } from '@angular/core';

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrl: './news-list.component.scss'
})
export class NewsListComponent {
  newsList = [
  {
    image: 'assets/news/news1.jpg',
    category: 'Higher Education News',
    date: new Date(2025, 4, 18),
    title: 'House of Representatives Unanimously Passes Bill...',
    description: 'Kathmandu, May 18 – In a landmark decision, the House of Representatives unanimously passed...'
  },
  {
    image: 'assets/news/news2.jpg',
    category: 'Latest School News',
    date: new Date(2025, 4, 18),
    title: 'Education Bill Aims to Convert 46,000 Temporary Teachers...',
    description: 'Kathmandu, Nepal – In a significant step to address the demands of community school teachers...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  },
  {
    image: 'assets/news/news3.jpg',
    category: 'Plan and Policies',
    date: new Date(2025, 4, 18),
    title: 'School Education Bill: End of SEE and New Rules...',
    description: 'The parliamentary subcommittee formed under the coordination of MP Chhabailal Bishwakarma...'
  }
];

}
