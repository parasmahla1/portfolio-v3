import { MotionDiv } from '../lib/motion'
import { skillsData } from '../utils/data'
import { SectionContainer } from './SectionContainer'

const groups = [
  { label: 'Frontend', names: ['React', 'Nextjs', 'TypeScript', 'JavaScript', 'Tailwindcss', 'HTML', 'CSS'] },
  { label: 'Backend', names: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Firebase', 'Socket.io'] },
  { label: 'Other', names: ['Git', 'GitHub', 'C', 'C++', 'Solidity', 'Hardhat'] },
]

export const Skills = () => {
  const availableNames = new Set(skillsData.map((skill) => skill.name))
  return (
    <SectionContainer id="skills" eyebrow="04 / STACK" title="Tools.">
      <div className="grid grid-cols-[1fr_1.35fr_0.8fr] gap-10 md:grid-cols-1 md:gap-8">
        {groups.map((group, groupIndex) => (
          <MotionDiv
            key={group.label}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: groupIndex * 0.08 }}
            className="border-t pt-4"
          >
            <div className="mono-label mb-6 text-target">{group.label}</div>
            <div className="flex flex-wrap gap-x-5 gap-y-4">
              {group.names.filter((name) => availableNames.has(name) || name === 'PostgreSQL' || name === 'Socket.io').map((name) => (
                <span key={name} className="text-xl font-semibold tracking-tight sm:text-lg">{name}</span>
              ))}
            </div>
          </MotionDiv>
        ))}
      </div>
    </SectionContainer>
  )
}
