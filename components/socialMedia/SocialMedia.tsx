import React from 'react'
import { socialIcons } from '@/utils/constants'

type Props = {}
const SocialMedia = ({}: Props) => {
	return socialIcons.map((item, index) => (
		<a
			href={item.link}
			className={`text-secondary-color hover:bg-secondary-color p-2 pt-3 xs:p-2.5 xs:pt-3.75 sm:pt-4 md:pt-5 sm:p-3 md:p-3.75 hover:text-white rounded-md`}
			key={index}
			target='_blank'
		>
			<item.icon className={`text-xl w-4.5 aspect-square`} />
		</a>
	))
}

export default SocialMedia
