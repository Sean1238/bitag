export interface Program {
  id: string;
  title: string;
  category: 'Senior High School' | 'TESDA NC II' | 'Special Curricular';
  code: string;
  description: string;
  duration: string;
  careerPathways: string[];
  keySubjects: string[];
  iconName: string;
  featured?: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: 'Enrollment' | 'Academic' | 'Campus Life';
  summary: string;
  content: string;
  important?: boolean;
  author: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  url: string;
  category: 'Main Campus' | 'Workshops' | 'Students' | 'Special Facilities';
  description: string;
}

export interface SchoolHistoryEra {
  year: string;
  title: string;
  description: string;
}

export interface DepartmentUnit {
  name: string;
  description: string;
  offerings: string;
}
