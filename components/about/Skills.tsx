import React, { useState } from 'react'
import { SkillType } from '@/utils/types'

type Props = {
	skills: SkillType
	style?: string
}

const Skills = ({ skills, style }: Props) => {
	return (
		<div
			className={`rounded-xl hover:drop-shadow-2xl shadow-gray-300 ease-out duration-1000 ${
				style && style
			}`}
		>
			<p className='font-semibold sm:text-xl'>{`${skills.id}. ${skills.title}`}</p>
			<div className='mt-3 text-[13px] sm:text-[16px] text-[#697482]'>
				<div className='flex flex-wrap gap-1'>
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
	)
}

export default Skills
