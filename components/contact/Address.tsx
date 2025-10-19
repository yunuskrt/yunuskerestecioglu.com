import React, { useState } from 'react'
import { AddressType } from '@/utils/types'

type Props = {
	item: AddressType
}
const Address = ({ item }: Props) => {
	const [hover, setHover] = useState(false)

	return (
		<div
			className='max-w-84 p-3 md:p-3.75 lg:p-6 flex xs:not-odd:my-3 rounded-[10px] bg-white  hover:scale-[1] duration-450  cursor-pointer hover:shadow-[0px_0px_37px_5px_rgba(0,_0,_0,_0.1)] shadow-shadow-color max-sm:mx-auto'
			/* Scale effect:  */
			onMouseEnter={() => setHover(true)}
			onMouseLeave={() => setHover(false)}
		>
			<div
				className={`h-10 md:h-12 aspect-square ${
					hover ? 'bg-secondary-color' : 'bg-secondary-label-color'
				} flex justify-center items-center rounded-[4px]`}
			>
				<item.icon
					className={`text-lg md:text-xl ${
						hover ? 'text-white' : 'text-secondary-color'
					}`}
				/>
			</div>
			<div className='ms-3.25'>
				<p className='text-[12px] md:text-[14px] text-info-color font-normal'>
					{item?.title}:
				</p>
				<p className='text-[14px] md:text-[16px] text-content-color font-medium'>
					{item?.description}
				</p>
			</div>
		</div>
	)
}

export default Address
