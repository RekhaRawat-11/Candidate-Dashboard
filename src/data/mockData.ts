import { Candidate, JobAssignment, Note } from '@/types/candidate';

export const mockCandidate: Candidate = {
  id: '231',
  name: 'William Sample',
  email: 'williamsample@gmail.com',
  phone: '+91 9021232326',
  title: 'Senior Product Manager',
  location: 'Dallas, United States',
  avatar: '/lovable-uploads/376a5c03-db9e-4600-b2e9-04f681816a78.png',
  status: 'Contact Linked',
  currentOrganization: 'World Bank Group',
  skills: ['HTML', 'CSS', 'Javascript'],
  availableFrom: 'Jul, 14, 2023',
  currentSalary: 6000,
  noticePeriod: '90 Days',
  fullAddress: '9400 Ashton Rd, Philadelphia...',
  resume: 'Resume',
  totalExperience: '5 Years',
  summary: 'Experienced Senior Product Manager with a strong background in fintech and digital transformation.',
  currentEmploymentStatus: 'Employed',
  dateOfBirth: '15 June 1993',
  relevantExperience: '7 Years',
  salaryExpectation: 9000,
  salaryType: 'Annual',
  languageSkills: 'English(Elementary proficiency)',
  socialLinks: {
    twitter: 'https://twitter.com/williamsample',
    linkedin: 'https://linkedin.com/in/williamsample',
    github: 'https://github.com/williamsample',
    portfolio: 'https://williamsample.dev'
  }
};

export const mockJobAssignments: JobAssignment[] = [
  {
    id: '1',
    title: 'Senior Product Manager',
    company: 'Recruit CRM',
    assignedDate: 'Jul 10, 2023',
    status: 'assigned'
  },
  {
    id: '2',
    title: 'Senior Product Manager',
    company: 'Recruit CRM',
    assignedDate: 'Jul 10, 2023',
    status: 'assigned'
  },
  {
    id: '3',
    title: 'Senior Product Manager',
    company: 'Recruit CRM',
    assignedDate: 'Jul 10, 2023',
    status: 'assigned'
  }
];

export const mockNotes: Note[] = [
  {
    id: '1',
    content: 'Lorem dolore sit et aute cupidatat eu Lorem tempor proident consequat. In dolore mollit laborum ex cillum laboris occaecat ipsum Lorem cupidatat.',
    author: 'John Doe',
    createdAt: 'Jul 12, 2023, 11:54 am',
    type: 'note'
  },
  {
    id: '2',
    content: 'Lorem dolore sit et aute cupidatat eu Lorem tempor proident consequat. In dolore mollit laborum ex cillum laboris occaecat ipsum Lorem cupidatat.',
    author: 'John Doe',
    createdAt: 'Jul 12, 2023, 11:54 am',
    type: 'note'
  },
  {
    id: '3',
    content: 'Lorem dolore sit et aute cupidatat eu Lorem tempor proident consequat. In dolore mollit laborum ex cillum laboris occaecat ipsum Lorem cupidatat.',
    author: 'John Doe',
    createdAt: 'Jul 12, 2023, 11:54 am',
    type: 'note'
  }
];