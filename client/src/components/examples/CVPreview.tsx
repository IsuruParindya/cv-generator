import { CVPreview } from '../CVPreview'
import { CVData } from '@/types/cv'

export default function CVPreviewExample() {
  const mockData: CVData = {
    personalInfo: {
      fullName: 'John Doe',
      email: 'john.doe@email.com',
      phone: '+1 (555) 123-4567',
      address: 'New York, NY',
      linkedin: 'linkedin.com/in/johndoe',
      website: 'johndoe.com',
      summary: 'Experienced software developer with 5+ years in full-stack development.'
    },
    experience: [
      {
        id: '1',
        company: 'Tech Corp',
        position: 'Senior Developer',
        startDate: '2022-01',
        endDate: '',
        current: true,
        description: 'Led development of React applications and mentored junior developers.'
      }
    ],
    education: [
      {
        id: '1',
        institution: 'University of Technology',
        degree: "Bachelor's",
        field: 'Computer Science',
        startDate: '2018-09',
        endDate: '2022-05',
        current: false,
        gpa: '3.8'
      }
    ],
    skills: ['React', 'TypeScript', 'Node.js', 'Python'],
    projects: [
      {
        id: '1',
        name: 'E-commerce Platform',
        description: 'Built a full-stack e-commerce solution',
        technologies: ['React', 'Node.js', 'MongoDB'],
        link: 'https://github.com/johndoe/ecommerce',
        startDate: '2023-01',
        endDate: '2023-06',
        current: false
      }
    ]
  }

  return <CVPreview data={mockData} />
}