import React from 'react'
import Education from './Education'
import Skills from './Skills'
import { educationData, skillsData } from '@/utils/constants'

type Props = {}
const About = ({}: Props) => {
	return (
		<div
			className='content grid xl:grid-cols-2 xl:items-center px-2  max-xxl:px-4'
			id='about'
		>
			<div className='max-xs:mb-3 max-xl:mb-8'>
				<ol className='relative border-s border-gray-200 dark:border-gray-700'>
					{educationData.map((edu) => {
						return <Education edu={edu} key={edu.id} />
					})}
				</ol>
			</div>

			<div className='grid xs:grid-cols-2 justify-end my-2 w-fit mx-auto '>
				{skillsData.map((skills, index) => {
					return (
						<Skills
							skills={skills}
							style={`max-xs:mt-3 p-4 sm:p-8 bg-white  sm:max-w-88 ${
								index % 2 == 1 ? 'xs:ms-3 xs:mt-6 ' : 'xs:mb-6'
							}`}
							key={index}
						/>
					)
				})}
			</div>
		</div>
	)
}

export default About
