import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import Project from './Project'
import { projectsData } from '@/utils/constants'

// Breakpoints for swiperJS
const custom_breakpoints = {
	640: {
		slidesPerView: 2,
		spaceBetween: 15,
	},
	845: {
		slidesPerView: 3,
		spaceBetween: 15,
	},
	1220: {
		slidesPerView: 3,
		spaceBetween: 24,
	},
}
type Props = {}
const Projects = ({}: Props) => {
	return (
		<div className='content py-25 px-2 relative' id='projects'>
			<div className='max-w-135 text-center mx-auto pb-17.5'>
				<p className='section-title pb-6'>Projects</p>
				<p className='text-xs xs:text-[16px] md:text-lg text-gray-400'>
					Here are some of my recent projects showcasing my skills and
					experience.
				</p>
			</div>
			<Swiper
				grabCursor={true}
				breakpoints={custom_breakpoints}
				pagination={{ clickable: true }}
				modules={[Pagination]}
			>
				{projectsData?.map((data, index) => (
					<SwiperSlide
						key={index}
						className='mb-10' /* pagination margin bottom to 40px */
						style={{ backgroundColor: 'rgba(0,0,0,0)' }}
					>
						<Project project={data} key={index} />
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	)
}

export default Projects
