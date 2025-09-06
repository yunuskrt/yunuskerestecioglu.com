import React, { useState } from 'react'
import { SkillType } from '@/utils/types'

type Props = {
	skills: SkillType
	style?: string
}

const Skills = ({ skills, style }: Props) => {
	const [hover, setHover] = useState(false)
	return (
		<div
			className={`rounded-xl hover:drop-shadow-2xl shadow-gray-300 ease-out duration-1000  ${
				style && style
			}`}
			onMouseOver={() => setHover(true)}
			onMouseOut={() => setHover(false)}
		>
			<div
				className={`w-11 h-11 sm:w-18 sm:h-18 ${
					hover ? 'bg-picto-primary' : 'bg-[#EDD8FF80]'
				} text-center center rounded-md`}
			>
				<skills.icon
					className={`max-sm:p-2 sm:w-8 sm:h-8 ${
						hover ? 'text-white' : 'text-[#A53DFF]'
					}`}
				/>
			</div>
			<div className='mt-3 xs:mt-4 sm:mt-8'>
				<p className='font-semibold sm:text-xl'>{`${skills.id}. ${skills.title}`}</p>
				<div className='mt-3 text-[13px] sm:text-[16px] text-[#697482]'>
					<div className='flex flex-wrap gap-2'>
						{skills.skills.map((skill, index) => (
							<span
								key={index}
								className='bg-gray-100 text-gray-800 text-xs font-medium me-2 px-2.5 py-0.5 rounded-sm border border-gray-500'
							>
								{skill}
							</span>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

export default Skills
