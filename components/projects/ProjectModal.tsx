import React, { forwardRef } from 'react'
import { ProjectType } from '@/utils/types'

type Props = {
	project: ProjectType
	ref: React.Ref<HTMLDialogElement> | null
}

const ProjectModal = forwardRef<HTMLDialogElement, Props>(
	({ project }, ref) => {
		return (
			<dialog
				ref={ref}
				id='project_modal'
				className='modal modal-bottom sm:modal-middle'
			>
				<div className='modal-box'>
					<form method='dialog'>
						<button className='btn btn-sm btn-circle btn-ghost absolute right-2 top-2'>
							✕
						</button>
					</form>

					<span className='card-title text-violet-600 group inline-block relative w-fit'>
						{project.title}
					</span>

					<p className='text-sm text-gray-500'>{project.date}</p>

					<div className='space-y-4 mt-2'>
						<div className='flex rounded-md  bg-base-100 overflow-hidden'>
							<div className='w-2 bg-violet-100' />
							<div className='p-3 flex-1 text-sm'>{project.overview}</div>
						</div>

						<div className='flex flex-wrap gap-1.5'>
							{project.keywords.map((kw, index) => (
								<span
									key={index}
									className='bg-gray-100 text-gray-800 text-xs font-medium me-1 px-2.5 py-0.5 rounded-sm border border-gray-500'
								>
									{kw}
								</span>
							))}
						</div>

						<ul className='space-y-3 list-disc list-inside text-sm text-gray-600'>
							{project.links.map((link, i) => (
								<li
									key={i}
									className='flex rounded-md  bg-base-100 overflow-hidden space-x-2'
								>
									<div className='w-1.5 bg-violet-100' />

									<a
										className='text-gray-800 font-bold group inline-block relative w-fit'
										href={link.url}
										target='_blank'
									>
										{link.label}
										<span className='absolute left-0 bottom-0 h-0.5 w-full bg-gray-600 scale-x-0 duration-300 group-hover:scale-x-100'></span>
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>
				<form method='dialog' className='modal-backdrop'>
					<button>close</button>
				</form>
			</dialog>
		)
	}
)

ProjectModal.displayName = 'ProjectModal'

export default ProjectModal
