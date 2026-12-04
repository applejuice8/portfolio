import { Club } from './types'

const clubsData: Club[] = [
    {
        name: 'AWS Student Builder Group - Sunway University',
        positions: [
            {
                role: 'President',
                period: { start: 'Dec. 2026', end: 'Present' },
            },
            {
                role: 'Executive of Event Management',
                period: { start: 'Jan. 2026', end: 'Nov. 2026' },
            },
        ],
        logo: { name: 'AWS SBG', light: 'aws-sbg.svg', dark: 'aws-sbg.svg' },
    },
    {
        name: 'Sunway Cybersecurity Club',
        positions: [
            {
                role: 'Events Director',
                period: { start: 'Dec. 2026', end: 'Present' },
            },
        ],
        logo: { name: 'CSC', file: 'csc.jpeg' },
    },
    {
        name: 'Sunway Tech Club',
        positions: [
            {
                role: 'Committee - Education Department',
                period: { start: 'May 2026', end: 'Present' },
            },
        ],
        logo: { name: 'STC', light: 'stc.png', dark: 'stc.png' },
    },
    {
        name: 'Sunway AI Builders Club',
        positions: [
            {
                role: 'Tech Executive',
                period: { start: 'Oct. 2025', end: 'Nov. 2026' },
            },
        ],
        logo: { name: 'SAIBC', file: 'saibc.png' },
    },
]

export default clubsData
