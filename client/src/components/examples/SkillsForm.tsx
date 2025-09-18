import { SkillsForm } from '../SkillsForm'
import { useState } from 'react'

export default function SkillsFormExample() {
  const [data, setData] = useState<string[]>(['React', 'TypeScript', 'Node.js', 'Python'])

  return <SkillsForm data={data} onChange={setData} />
}