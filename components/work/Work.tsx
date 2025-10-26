import React from 'react'
import { useRouter } from 'next/router'
import { useTranslations } from 'next-intl'
import Company from './Company'
import { workData } from '@/utils/constants'
import { WorkType } from '@/utils/types'

type Props = {}
const Work = ({}: Props) => {
	const t = useTranslations('Work')
	const { locale } = useRouter()

	const works: WorkType[] = workData[locale as 'en' | 'tr' | 'fr']
	return (
		<section className='py-20 px-10 overflow-x-scroll' id='work'>
			<div className='max-w-screen-md mx-auto text-center'>
				<h2 className='section-title'>{t('title')}</h2>

				<p className='text-lg text-info-color'>{t('description')}</p>
			</div>
			{/* <Timeline /> */}
			<>
				{/* Mobile - Vertical */}
				<ul className='timeline timeline-compact timeline-vertical md:hidden'>
					{works.map((job, index) => (
						<Company
							key={index}
							job={job}
							index={index}
							total={works.length}
							isHorizontal={false}
						/>
					))}
				</ul>

				{/* Desktop - Horizontal */}
				<ul className='hidden md:flex timeline timeline-compact timeline-horizontal mt-10 items-stretch'>
					{works.map((job, index) => (
						<Company
							key={index}
							job={job}
							index={index}
							total={works.length}
							isHorizontal={true}
						/>
					))}
				</ul>
			</>
		</section>
	)
}

export default Work
