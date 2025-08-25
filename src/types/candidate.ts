export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  location: string;
  avatar: string;
  status: string;
  currentOrganization: string;
  skills: string[];
  availableFrom: string;
  currentSalary: number;
  noticePeriod: string;
  fullAddress: string;
  resume: string;
  totalExperience: string;
  summary: string;
  currentEmploymentStatus: string;
  dateOfBirth: string;
  relevantExperience: string;
  salaryExpectation: number;
  salaryType: string;
  languageSkills: string;
  socialLinks: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
  };
}

export interface JobAssignment {
  id: string;
  title: string;
  company: string;
  assignedDate: string;
  status: 'assigned' | 'applied' | 'interview' | 'rejected' | 'offered';
}

export interface Note {
  id: string;
  content: string;
  author: string;
  createdAt: string;
  type: 'note' | 'call' | 'meeting';
}