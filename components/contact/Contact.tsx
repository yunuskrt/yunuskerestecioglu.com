import React from 'react'
import Address from './Address'
import Form from './Form'
import SocialMedia from '@/components/socialMedia/SocialMedia'

import { addressData } from '@/utils/constants'

type Props = {}
const Contact = ({}: Props) => {
	return (
		<div className='relative -bottom-15 -mt-15 z-10 px-2'>
			<div
				className='content p-4 md:p-10 lg:p-22 bg-white rounded-2xl shadow-[0px_0px_90px_9px_rgba(0,_0,_0,_0.1)]'
				id='contact'
			>
				<div className='flex flex-col-reverse lg:gap-5 xl:gap-25.75 lg:flex-row justify-between'>
					<div>
						<div>
							<p className='text-[35px] max-lg:hidden font-semibold text-nowrap text-[#132238]'>
								Contact with me
							</p>
						</div>
						<div className='my-8.75 sm:max-lg:flex justify-between items-center'>
							{addressData.map((item, index) => (
								<Address item={item} key={index} />
							))}
						</div>
						<div className='w-full flex max-lg:text-center justify-center max-md:mb-4'>
							<SocialMedia />
						</div>
					</div>
					<div className='w-full overflow-y-scroll py-6.5'>
						<p className='text-xl mb-2 xs:text-2xl sm:text-2xl md:text-[38px] font-semibold text-[#132238] lg:hidden text-center'>
							Contact with me
						</p>
						<Form />
					</div>
				</div>
			</div>
		</div>
	)
}

export default Contact
