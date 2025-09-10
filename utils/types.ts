import { IconType } from 'react-icons'

export type AddressType = {
	icon: IconType
	title: string
	description: string
}

import { StaticImageData } from 'next/image'
export type BlogType = {
	id: number
	image: StaticImageData
	date: string
	comments: number
	title: string
	link: string
}

export type EducationType = {
	id: number
	title: string
	subtitle: string
	date: string
	url: string
	icon: IconType
}

export type SkillType = {
	id: number
	title: string
	skills: string[]
}

export type WorkType = {
	date: string
	company: string
	role: string
	context: string
	desc: string
	url: string
	keywords: string[]
}
