import { ProjectsForm } from '../ProjectsForm'
import { Project } from '@/types/cv'
import { useState } from 'react'

export default function ProjectsFormExample() {
  const [data, setData] = useState<Project[]>([
    {
      id: '1',
      name: 'E-commerce Platform',
      description: 'Built a full-stack e-commerce solution with React and Node.js',
      technologies: ['React', 'Node.js', 'MongoDB'],
      link: 'https://github.com/johndoe/ecommerce',
      startDate: '2023-01',
      endDate: '2023-06',
      current: false
    }
  ])

  return <ProjectsForm data={data} onChange={setData} />
}