import React, { useState, useRef } from 'react'
import { WorkType } from '@/utils/types'
import { FaCheckCircle } from 'react-icons/fa'
import { BsArrowUp } from 'react-icons/bs'
import CompanyModal from './CompanyModal'

type Props = {
	job: WorkType
	index: number
	total: number
	isHorizontal: boolean
}

const Company = ({ job, index, total, isHorizontal }: Props) => {
	const [hover, setHover] = useState(false)
	const modalRef = useRef<HTMLDialogElement>(null)
	const maxKeywords = 4
	const keywordsToShow = job.keywords.slice(0, maxKeywords)
	const remaining = job.keywords.length - maxKeywords
	return (
		<li
			className={isHorizontal ? 'flex-1' : ''}
			onMouseOver={() => setHover(true)}
			onMouseOut={() => setHover(false)}
		>
			{/* Line top/left */}
			{index !== 0 && <hr className='bg-base-300' />}

			{/* Icon */}
			<div className='timeline-middle'>
				<div
					className={`h-10 w-10 rounded-full grid place-items-center text-white
				 ${
						hover
							? 'bg-picto-primary'
							: 'bg-gradient-to-br from-fuchsia-500 to-violet-600'
					}  shadow-lg`}
				>
					<FaCheckCircle />
				</div>
			</div>

			{/* Card */}
			<div className={`timeline-end ${isHorizontal ? '' : 'mb-10'}`}>
				<div
					className={`card bg-base-100 shadow-xl rounded-2xl w-full 
						h-[300px]
						xs:h-[400px]
						sm:h-[300px]
						md:h-[425px]  
						lg:h-[350px]        
						xl:h-[300px]          
						overflow-scroll 
						hover:drop-shadow-2xl
  					`}
				>
					<div className='card-body'>
						<a
							className='card-title text-violet-600 group inline-block relative w-fit'
							href={job.url}
							target='_blank'
						>
							{job.company}
							<span className='absolute left-0 bottom-0 h-0.5 w-full bg-violet-600 scale-x-0 duration-300 group-hover:scale-x-100'></span>
						</a>

						<p className='text-sm text-gray-500'>{job.date}</p>
						<div className='flex flex-row md:flex-col lg:flex-row gap-1'>
							<h4 className='font-semibold text-xs mt-1'>{job.role}</h4>
							<span className='w-fit self-start text-xs bg-violet-100 text-gray-900 px-2 py-1 rounded items-center h-fit font-medium'>
								{job.context}
							</span>
						</div>

						<p className='text-sm text-gray-600'>{job.desc}</p>
						<div className='mt-3 text-[13px] sm:text-[16px] text-[#697482]'>
							<div className='flex flex-wrap gap-1'>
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
							<div>
								<span
									className='group cursor-pointer text-sm text-violet-600 hover:text-black transition-colors duration-300 mt-auto flex justify-end items-center'
									onClick={() => {
										modalRef.current?.showModal()
									}}
								>
									See More
									<BsArrowUp className='inline-block ms-1 transition-transform duration-300 group-hover:-translate-y-1' />
								</span>
								<CompanyModal job={job} ref={modalRef} />
							</div>
						</div>
					</div>
				</div>
			</div>

			{/* Line bottom/right */}
			{index !== total - 1 && <hr className='bg-base-300' />}
		</li>
	)
}

export default Company
