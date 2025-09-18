import { EducationForm } from '../EducationForm'
import { Education } from '@/types/cv'
import { useState } from 'react'

export default function EducationFormExample() {
  const [data, setData] = useState<Education[]>([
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
  ])

  return <EducationForm data={data} onChange={setData} />
}