import React, { useState } from 'react'
import { EducationType } from '@/utils/types'

type Props = {
	edu: EducationType
}
const Education = ({ edu }: Props) => {
	const [hover, setHover] = useState(false)
	return (
		<li
			className='mb-25 ms-6'
			onMouseOver={() => setHover(true)}
			onMouseOut={() => setHover(false)}
		>
			<span
				className={`absolute flex items-center justify-center w-8 h-8 rounded-full -start-4 ring-0 ring-white dark:ring-gray-900 ${
					hover ? 'bg-picto-primary' : 'bg-[#944dd1]'
				}`}
			>
				<edu.icon className='text-white w-4 h-4' />
			</span>

			<h3 className='mb-1 text-lg font-semibold sm:text-xl'>
				<a
					className='group inline-block relative w-fit'
					href={edu.url}
					target='_blank'
				>
					{edu.title}
					<span className='absolute left-0 bottom-0 h-0.5 w-full bg-gray-800 scale-x-0 duration-300 group-hover:scale-x-100'></span>
				</a>
			</h3>
			<time className='block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500'>
				{edu.date}
			</time>
			<p className='text-base font-normal text-gray-500 dark:text-gray-400'>
				{edu.subtitle}
			</p>
		</li>
	)
}

export default Education
