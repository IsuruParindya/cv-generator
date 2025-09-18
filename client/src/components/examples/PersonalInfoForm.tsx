import { PersonalInfoForm } from '../PersonalInfoForm'
import { PersonalInfo } from '@/types/cv'
import { useState } from 'react'

export default function PersonalInfoFormExample() {
  const [data, setData] = useState<PersonalInfo>({
    fullName: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    address: 'New York, NY',
    linkedin: 'linkedin.com/in/johndoe',
    website: 'johndoe.com',
    summary: 'Experienced software developer with 5+ years in full-stack development. Passionate about creating scalable web applications and learning new technologies.'
  })

  return <PersonalInfoForm data={data} onChange={setData} />
}