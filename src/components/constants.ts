import type { Transition } from "motion"


export const links = [
    "twitter", "linkedin", "acebook", "instagram"
]


export const textInVariant = {
    initial: {
        y: 0
    },
    hovered: {
        y: '-100%'
    }
}

export const textOutVariant = {
    initial: {
        y: '100%'
    },
    hovered: {
        y: 0
    }
}

const duration = 0.25
const delay = 0.025

export const transiton = (index: number): Transition => {
    return {
        duration,
        ease: 'easeInOut',
        delay: delay * index
    }
}