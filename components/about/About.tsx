import React from 'react'
import Education from './Education'
import Skills from './Skills'
import { educationData, skillsData } from '@/utils/constants'

type Props = {}
const About = ({}: Props) => {
	return (
		<section className=' overflow-x-scroll' id='about'>
			<div className='max-w-screen-md mx-auto text-center px-4'>
				<h2 className='text-4xl font-bold mb-4'>About</h2>

				<p className='text-lg text-gray-400'>
					My educational background and the technical skills I've acquired over
					the years.
				</p>
			</div>
			<div className='content grid xl:grid-cols-2 xl:items-center gap-12 px-2 py-8 max-xxl:px-4'>
				{/* Timeline */}
				<div className='max-w-lg mx-auto w-full'>
					<ul className='timeline timeline-snap-icon timeline-compact timeline-vertical '>
						{educationData.map((edu, index) => (
							<Education
								edu={edu}
								index={index}
								total={educationData.length}
								key={edu.id}
							/>
						))}
					</ul>
				</div>

				{/* Skills */}
				<div className='grid xs:grid-cols-2 gap-6 my-2 w-fit mx-auto'>
					{skillsData.map((skills, index) => (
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
