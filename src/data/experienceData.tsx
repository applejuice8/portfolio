import { Experience } from './types'

const experienceData: Experience[] = [
    {
        company: 'Teel',
        location: 'Bangsar, Kuala Lumpur',
        title: 'Software Engineering Intern',
        period: { start: 'Aug. 2026', end: 'Nov. 2026' },
        logo: { name: 'Teel', file: 'teel.svg', fullBleed: true },
        points: [
            'Resolved a 30s proxy vs. 570s extraction timeout gap by building an async document extraction pipeline (202 + background run + polling), then replaced client polling with WebSocket',
            'Added panic recovery to all concurrent provider fan-out goroutines in the live-rates endpoints, preventing malformed third-party responses from crashing the process and disrupting in-flight payout requests',
            'Added two new stablecoin chains (Base, Arbitrum) to Collections home wallets, and enforced a deposit-only model that refuses sends until gas sponsorship and pricing exist',
            'Ran end-to-end QA on sandbox payment workflows, surfacing 40+ defects across balance consistency, payout failures, validation gaps, stale UI state, and provider pricing',
        ],
        pointHighlights: [
            ['async document extraction pipeline', 'WebSocket'],
            ['panic recovery', 'goroutines'],
            ['two new stablecoin chains'],
            ['end-to-end QA', '40+ defects'],
        ],
    },
    {
        company: 'Upwork',
        location: 'Remote',
        title: 'Freelance Web Scraper',
        period: { start: 'Jan. 2024', end: 'Oct. 2025' },
        logo: { name: 'Upwork', light: 'upwork.svg', dark: 'upwork.svg' },
        points: [
            'Built custom scraping scripts using Python (Selenium, Playwright, Beautiful Soup) to extract data from websites',
            'Delivered clean, well-formatted datasets to clients using pandas',
        ],
        pointHighlights: [
            ['custom scraping scripts', 'Python (Selenium, Playwright, Beautiful Soup)'],
            ['clean, well-formatted datasets', 'pandas'],
        ],
    },
]

export default experienceData
