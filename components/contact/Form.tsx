import React from 'react'
import { VscSend } from 'react-icons/vsc'

const commonClass =
	'input input-lg border-0 border-b-2 focus:outline-none focus:placeholder:text-picto-primary placeholder:text-[15px] md:placeholder:text-lg focus:border-picto-primary border-[#E6E8EB] w-full rounded-none px-0'

type Props = {}
const Form = ({}: Props) => {
	return (
		<div className='mx-2 mt-4 md:mt-0 md:mx-0'>
			<form className='flex flex-col gap-5 mt-6'>
				<input
					type='text'
					placeholder='Name*'
					className={`${commonClass}`}
					required
				/>
				<input
					type='email'
					placeholder='Email*'
					className={`${commonClass}`}
					required
				/>
				<input
					type='text'
					placeholder='Location*'
					className={`${commonClass}`}
					required
				/>
				<input
					type='text'
					placeholder='Subject*'
					className={`${commonClass}`}
					required
				/>
				<input
					type='text'
					placeholder='Message*'
					className={`${commonClass}`}
					required
				/>
				<button
					type='submit'
					className='btn gap-3 max-lg:mx-auto btn-primary rounded-sm mt-5 text-[13px] md:text-[16px] w-fit font-semibold lg:mt-12.5 p-2 md:px-4'
				>
					Submit <VscSend />
				</button>
			</form>
		</div>
	)
}

export default Form
