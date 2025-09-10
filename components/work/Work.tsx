import React from 'react'
import { workData } from '@/utils/constants'
import Company from './Company'

const Work = () => {
	return (
		<section className='py-20 px-10 overflow-x-scroll' id='work'>
			<div className='max-w-screen-md mx-auto text-center'>
				<h2 className='text-4xl font-bold mb-4'>Work</h2>

				<p className='text-lg text-gray-400'>
					My journey so far in the industry and the milestones I've achieved.
				</p>
			</div>
			{/* <Timeline /> */}
			<>
				{/* Mobile - Vertical */}
				<ul className='timeline timeline-compact timeline-vertical md:hidden'>
					{workData.map((job, index) => (
						<Company
							key={index}
							job={job}
							index={index}
							total={workData.length}
							isHorizontal={false}
						/>
					))}
				</ul>

				{/* Desktop - Horizontal */}
				<ul className='hidden md:flex timeline timeline-compact timeline-horizontal mt-10 items-stretch'>
					{workData.map((job, index) => (
						<Company
							key={index}
							job={job}
							index={index}
							total={workData.length}
							isHorizontal={true}
						/>
					))}
				</ul>
			</>
		</section>
	)
}

export default Work
