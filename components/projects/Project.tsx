import React, { useRef } from 'react'
import { useTranslations } from 'next-intl'
import { ProjectType } from '@/utils/types'
import { BsArrowUp } from 'react-icons/bs'
import ProjectModal from './ProjectModal'

type Props = {
	project: ProjectType
}

const Project = ({ project }: Props) => {
	const t = useTranslations('Projects')
	const maxKeywords = 4
	const keywordsToShow = project.keywords.slice(0, maxKeywords)
	const remaining = project.keywords.length - maxKeywords

	const modalRef = useRef<HTMLDialogElement>(null)

	return (
		<div className='p-6 overflow-hidden rounded-lg bg-base-100 shadow-xl rounded-2xl hover:drop-shadow-2xl shadow-shadow-color transition-all duration-300 h-[325px] flex flex-col'>
			{/* title */}
			<span className='card-title text-primary-color group inline-block relative w-fit'>
				{project.title}
			</span>

			{/* content (date + description) */}
			<div className='flex-1 mt-2'>
				<p className='text-[10px] xs:text-[14px] font-normal text-date-color'>
					{project.date}
				</p>
				<p className='text-sm text-content-color'>{project.description}</p>
			</div>

			{/* bottom section (labels + buttons) */}
			<div className='mt-auto text-[13px] sm:text-[16px] text-content-color'>
				{/* labels */}
				<div className='flex items-center flex-wrap gap-1 mb-3'>
					{keywordsToShow.map((kw, index) => (
						<span
							key={index}
							className='bg-primary-label-color text-content-color text-xs font-medium me-1 px-2.5 py-0.5 rounded-sm border border-shadow-color'
						>
							{kw}
						</span>
					))}

					{remaining > 0 && (
						<span className='text-info-color text-xs font-medium'>
							+{remaining} {t('moreLabel')}
						</span>
					)}
				</div>

				{/* buttons */}
				<div className='flex justify-between items-center'>
					<div className='flex items-center gap-2'>
						{project.links.length === 1 ? (
							<a
								className='text-sm text-primary-color group inline-block relative w-fit'
								href={project.links[0].url}
								target='_blank'
							>
								{project.links[0].label}
								<span className='absolute left-0 bottom-0 h-0.5 w-full bg-primary-color scale-x-0 duration-300 group-hover:scale-x-100'></span>
							</a>
						) : project.links.length > 1 ? (
							<div className='dropdown dropdown-hover dropdown-top'>
								<span className='group cursor-pointer text-sm text-primary-color hover:text-black transition-colors duration-300'>
									{t('repoLinks')}
									<BsArrowUp className='inline-block ms-1 transition-transform duration-300 group-hover:-translate-y-1' />
								</span>
								<ul className='menu dropdown-content bg-base-100 rounded-box z-50 w-52 p-2 shadow'>
									{project.links.map((link, idx) => (
										<li key={idx}>
											<a
												href={link.url}
												target='_blank'
												rel='noopener noreferrer'
												className='text-sm text-content-color hover:text-primary-color'
											>
												{link.label}
											</a>
										</li>
									))}
								</ul>
							</div>
						) : null}
					</div>
					<span
						className='group cursor-pointer text-sm text-primary-color hover:text-black transition-colors duration-300'
						onClick={() => {
							modalRef.current?.showModal()
						}}
					>
						{t('seeMore')}
						<BsArrowUp className='inline-block ms-1 transition-transform duration-300 group-hover:-translate-y-1' />
					</span>
					<ProjectModal project={project} ref={modalRef} />
				</div>
			</div>
		</div>
	)
}

export default Project
