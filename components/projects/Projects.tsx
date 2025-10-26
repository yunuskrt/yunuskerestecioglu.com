import React from 'react'
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/router'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination } from 'swiper/modules'
import Project from './Project'
import { projectsData } from '@/utils/constants'
import { ProjectType } from '@/utils/types'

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
	const t = useTranslations('Projects')
	const { locale } = useRouter()
	const projects: ProjectType[] = projectsData[locale as 'en' | 'tr' | 'fr']
	return (
		<div className='content py-25 px-2 relative' id='projects'>
			<div className='max-w-135 text-center mx-auto pb-17.5'>
				<p className='section-title'>{t('title')}</p>
				<p className='text-xs xs:text-[16px] md:text-lg text-info-color'>
					{t('description')}
				</p>
			</div>
			<Swiper
				grabCursor={true}
				breakpoints={custom_breakpoints}
				pagination={{ clickable: true }}
				modules={[Pagination]}
			>
				{projects?.map((data, index) => (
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
