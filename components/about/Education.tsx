import React, { useState } from 'react'
import { EducationType } from '@/utils/types'

type Props = {
	edu: EducationType
	index: number
	total: number
}
const Education = ({ edu, index, total }: Props) => {
	const [hover, setHover] = useState(false)
	return (
		<li onMouseOver={() => setHover(true)} onMouseOut={() => setHover(false)}>
			{/* Top line */}
			{index !== 0 && <hr className='bg-gray-300' />}

			{/* Icon */}
			<div className='timeline-middle'>
				<div
					className={`w-10 h-10 rounded-full flex items-center justify-center ${
						hover ? 'bg-picto-primary' : 'bg-purple-600'
					}  text-white shadow-md`}
				>
					<edu.icon className='w-5 h-5' />
				</div>
			</div>

			{/* Card */}
			<div className='timeline-end mb-10 w-full'>
				<div
					className='card bg-base-100 shadow-lg rounded-xl hover:drop-shadow-2xl shadow-gray-300 ease-out
					duration-1000 border border-gray-200 h-full'
				>
					<div className='card-body p-5 flex flex-col h-full'>
						<a
							className='card-title text-lg sm:text-xl group inline-block relative w-fit'
							href={edu.url}
							target='_blank'
						>
							{edu.title}
							<span className='absolute left-0 bottom-0 h-0.5 w-full bg-gray-800 scale-x-0 duration-300 group-hover:scale-x-100'></span>
						</a>
						<p className='text-sm text-gray-500'>{edu.date}</p>
						<p className='text-sm text-gray-600'>{edu.subtitle}</p>
					</div>
				</div>
			</div>

			{/* Bottom line */}
			{index !== total - 1 && <hr className='bg-gray-300' />}
		</li>
	)
}

export default Education
