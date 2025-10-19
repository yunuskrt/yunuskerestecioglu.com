import React from 'react'

type Props = {
	width?: number
	height?: number
	className?: string
}

const Logo = ({ width = 64, height = 64, className }: Props) => (
	<svg
		xmlns='http://www.w3.org/2000/svg'
		width={width}
		height={height}
		viewBox='0 0 64 64'
		className={className}
	>
		<rect
			fill='var(--color-primary-color)'
			cx='32'
			width='64'
			height='64'
			cy='32'
			r='32'
		/>
		<text
			x='50%'
			y='50%'
			style={{
				color: '#fff',
				lineHeight: 1,
				fontFamily:
					"-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif",
			}}
			alignmentBaseline='middle'
			textAnchor='middle'
			fontSize='28'
			fontWeight='400'
			dy='.1em'
			dominantBaseline='middle'
			fill='#fff'
		>
			YK
		</text>
	</svg>
)

export default Logo
