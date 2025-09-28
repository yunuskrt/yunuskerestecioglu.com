import React, { useRef } from 'react'
import { ProjectType } from '@/utils/types'
import { BsArrowUp } from 'react-icons/bs'
import ProjectModal from './ProjectModal'

type Props = {
	project: ProjectType
}

const Project = ({ project }: Props) => {
	const maxKeywords = 4
	const keywordsToShow = project.keywords.slice(0, maxKeywords)
	const remaining = project.keywords.length - maxKeywords

	const modalRef = useRef<HTMLDialogElement>(null)

	return (
		<div className='p-6 overflow-hidden rounded-lg border border-gray-100 hover:shadow-2xl bg-white shadow-gray-300 transition-all duration-300 h-[275px] flex flex-col'>
			{/* title */}
			<span className='card-title text-violet-600 group inline-block relative w-fit'>
				{project.title}
			</span>

			{/* content (date + description) */}
			<div className='flex-1 mt-2'>
				<p className='text-[10px] xs:text-[14px] font-normal text-gray-400'>
					{project.date}
				</p>
				<p className='text-sm text-gray-600'>{project.description}</p>
			</div>

			{/* bottom section (labels + buttons) */}
			<div className='mt-auto text-[13px] sm:text-[16px] text-[#697482]'>
				{/* labels */}
				<div className='flex items-center flex-wrap gap-1 mb-3'>
					{keywordsToShow.map((kw, index) => (
						<span
							key={index}
							className='bg-gray-100 text-gray-800 text-xs font-medium me-1 px-2.5 py-0.5 rounded-sm border border-gray-500'
						>
							{kw}
						</span>
					))}

					{remaining > 0 && (
						<span className='text-gray-500 text-xs font-medium'>
							+{remaining} more
						</span>
					)}
				</div>

				{/* buttons */}
				<div className='flex justify-between items-center'>
					<div className='flex items-center gap-2'>
						{project.links.length === 1 ? (
							<a
								className='text-sm text-violet-600 group inline-block relative w-fit'
								href={project.links[0].url}
								target='_blank'
							>
								{project.links[0].label}
								<span className='absolute left-0 bottom-0 h-0.5 w-full bg-violet-600 scale-x-0 duration-300 group-hover:scale-x-100'></span>
							</a>
						) : project.links.length > 1 ? (
							<div className='dropdown dropdown-hover dropdown-top'>
								<span className='group cursor-pointer text-sm text-violet-600 hover:text-black transition-colors duration-300'>
									Repositories
									<BsArrowUp className='inline-block ms-1 transition-transform duration-300 group-hover:-translate-y-1' />
								</span>
								<ul className='menu dropdown-content bg-base-100 rounded-box z-50 w-52 p-2 shadow'>
									{project.links.map((link, idx) => (
										<li key={idx}>
											<a
												href={link.url}
												target='_blank'
												rel='noopener noreferrer'
												className='text-sm text-gray-700 hover:text-violet-600'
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
						className='group cursor-pointer text-sm text-violet-600 hover:text-black transition-colors duration-300'
						onClick={() => {
							modalRef.current?.showModal()
						}}
					>
						See More
						<BsArrowUp className='inline-block ms-1 transition-transform duration-300 group-hover:-translate-y-1' />
					</span>
					<ProjectModal project={project} ref={modalRef} />
				</div>
			</div>
		</div>
	)
}

export default Project
