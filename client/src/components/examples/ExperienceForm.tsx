import { ExperienceForm } from '../ExperienceForm'
import { Experience } from '@/types/cv'
import { useState } from 'react'

export default function ExperienceFormExample() {
  const [data, setData] = useState<Experience[]>([
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Developer',
      startDate: '2022-01',
      endDate: '',
      current: true,
      description: 'Led development of React applications and mentored junior developers.'
    }
  ])

  return <ExperienceForm data={data} onChange={setData} />
}