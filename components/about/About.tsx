import React from 'react'
import { useRouter } from 'next/router'
import { useTranslations } from 'next-intl'
import Education from './Education'
import Skills from './Skills'
import { educationData, skillsData } from '@/utils/constants'
import { EducationType, SkillType } from '@/utils/types'

type Props = {}
const About = ({}: Props) => {
	const t = useTranslations('About')
	const { locale } = useRouter()
	const educations: EducationType[] =
		educationData[locale as 'en' | 'tr' | 'fr']
	const skills: SkillType[] = skillsData[locale as 'en' | 'tr' | 'fr']

	return (
		<section className=' overflow-x-scroll' id='about'>
			<div className='max-w-screen-md mx-auto text-center px-4'>
				<h2 className='section-title'>{t('title')}</h2>

				<p className='text-lg text-info-color'>{t('description')}</p>
			</div>
			<div className='content grid xl:grid-cols-2 xl:items-center gap-12 px-2 py-8 max-xxl:px-4'>
				{/* Timeline */}
				<div className='max-w-lg mx-auto w-full'>
					<ul className='timeline timeline-snap-icon timeline-compact timeline-vertical '>
						{educations.map((edu, index) => (
							<Education
								edu={edu}
								index={index}
								total={educations.length}
								key={index}
							/>
						))}
					</ul>
				</div>

				{/* Skills */}
				<div className='grid xs:grid-cols-2 gap-6 my-2 w-fit mx-auto'>
					{skills.map((skills, index) => (
						<Skills
							skills={skills}
							style={`max-xs:mt-3 p-4 sm:p-8 bg-white sm:max-w-88 h-full ${
								index % 2 == 1 ? 'xs:ms-3 xs:mt-6' : 'xs:mb-6'
							}`}
							key={index}
						/>
					))}
				</div>
			</div>
		</section>
	)
}

export default About
