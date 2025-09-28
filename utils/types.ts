import { IconType } from 'react-icons'

export type AddressType = {
	icon: IconType
	title: string
	description: string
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
	contributions: string[]
	url: string
	keywords: string[]
}

export type ProjectType = {
	title: string
	date: string
	keywords: string[]
	description: string
	overview: string
	links: { label: string; url: string }[]
}
