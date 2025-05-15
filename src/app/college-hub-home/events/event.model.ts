export interface Event {
  slug: string;
  title: string;
  logo: string;
  coverImageUrl: string;
  excerpt: string;
  venue: string;
  effectiveFrom: string;
  effectiveTo: string;
}

export interface EventDetail extends Event {
  content: string;
  status: string;
}
