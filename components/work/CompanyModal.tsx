import React, { forwardRef } from 'react'
import { WorkType } from '@/utils/types'

type Props = {
	job: WorkType
	ref: React.Ref<HTMLDialogElement> | null
}

const CompanyModal = forwardRef<HTMLDialogElement, Props>(({ job }, ref) => {
	return (
		<dialog
			ref={ref}
			id='company_modal'
			className='modal modal-bottom sm:modal-middle'
		>
			<div className='modal-box'>
				<form method='dialog'>
					<button className='btn btn-sm btn-circle btn-ghost absolute right-2 top-2'>
						✕
					</button>
				</form>

				<a
					className='card-title text-violet-600 group inline-block relative w-fit'
					href={job.url}
					target='_blank'
				>
					{job.company}
					<span className='absolute left-0 bottom-0 h-0.5 w-full bg-violet-600 scale-x-0 duration-300 group-hover:scale-x-100'></span>
				</a>
				<p className='text-sm text-gray-500'>{job.date}</p>
				<div className='space-y-4 mt-2'>
					<div className='flex text-lg'>
						<h4 className='font-semibold text-sm mt-0.5'>
							{job.role}
							<span className=' mx-1 text-xs bg-violet-100 text-gray-900 px-2 py-1 rounded items-center h-fit font-medium'>
								{job.context}
							</span>
						</h4>
					</div>
					<div className='flex flex-wrap gap-1.5'>
						{job.keywords.map((kw, index) => (
							<span
								key={index}
								className='bg-gray-100 text-gray-800 text-xs font-medium me-1 px-2.5 py-0.5 rounded-sm border border-gray-500'
							>
								{kw}
							</span>
						))}
					</div>
					<ul className='space-y-3 list-disc list-inside text-sm text-gray-600'>
						{job.contributions.map((item, i) => (
							<li
								key={i}
								className='flex rounded-md  bg-base-100 overflow-hidden'
							>
								<div className='w-2 bg-violet-100' />

								<div className='p-3 flex-1'>{item}</div>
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
})

CompanyModal.displayName = 'CompanyModal'

export default CompanyModal
