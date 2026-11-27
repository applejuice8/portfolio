import { Education } from './types'

const educationData: Education[] = [
    {
        name: 'Sunway University & Lancaster University',
        programme: 'Bachelor of Science (Honours) in Computer Science',
        gradeLabel: 'CGPA',
        grade: '3.98 / 4.0',
        period: { start: 'Sept. 2024', end: 'Present', note: '(Expected: Sept. 2027)' },
        logos: [
            {
                name: 'Sunway University',
                light: 'sunway-university-light.png',
                dark: 'sunway-university-dark.png',
            },
            {
                name: 'Lancaster University',
                light: 'lancaster-university-light.png',
                dark: 'lancaster-university-dark.png',
            },
        ],
    },
    {
        name: 'Sunway College',
        programme: 'Foundation in Science and Technology',
        gradeLabel: 'CGPA',
        grade: '4.0 / 4.0',
        period: { start: 'Aug. 2023', end: 'Aug. 2024' },
        logos: [
            {
                name: 'Sunway College',
                light: 'sunway-college-light.png',
                dark: 'sunway-college-dark.png',
            },
        ],
    },
    {
        name: 'Catholic High School, PJ (SMJK Katholik)',
        programme: 'Sijil Pelajaran Malaysia (SPM)',
        gradeLabel: 'SPM',
        grade: '9A',
        period: { start: 'Jan. 2018', end: 'Mar. 2023' },
        logos: [
            {
                name: 'Catholic High School, PJ (SMJK Katholik)',
                light: 'catholic-high-school.png',
                dark: 'catholic-high-school.png',
            },
        ],
    },
]

export default educationData
