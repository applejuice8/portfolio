import { Fragment } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { experienceData } from '../../data'
import { getImage } from '../../lib/assets'
import { formatPeriod } from '../../lib/format'
import { logoFile } from '../../lib/logos'
import Img from '../Img/Img'
import './Experience.css'

const lastJob = experienceData.length - 1

function highlightPoint(point: string, phrases: string[]) {
    const matches = phrases
        .map((phrase) => ({ phrase, index: point.indexOf(phrase) }))
        .filter((match) => match.index >= 0)
        .sort((a, b) => a.index - b.index)

    const parts: { text: string; highlighted: boolean }[] = []
    let cursor = 0
    for (const { phrase, index } of matches) {
        if (index < cursor) continue
        if (index > cursor) parts.push({ text: point.slice(cursor, index), highlighted: false })
        parts.push({ text: phrase, highlighted: true })
        cursor = index + phrase.length
    }
    if (cursor < point.length) parts.push({ text: point.slice(cursor), highlighted: false })

    return parts.map((part, index) => (
        <Fragment key={index}>
            {part.highlighted ? <span className="highlight">{part.text}</span> : part.text}
        </Fragment>
    ))
}

/**
 * Experience as a connected feed: a large plain logo per job with a thin line down to the next one,
 * the company in big bold type, the title in blue, the dates at the right edge and the points as rows.
 */
function Experience() {
    const { isLight } = useTheme()

    return(
        <ol id="experience-list">
            {experienceData.map((job, index) => (
                <li key={job.company} className="job">
                    {index < lastJob && <span aria-hidden="true" className="job-line" />}
                    <Img
                        src={job.logo ? getImage('experience', logoFile(job.logo, isLight)) : undefined}
                        alt={job.company}
                        fit="contain"
                        className="job-logo"
                    />
                    <div className="job-body">
                        <div className="job-head">
                            <div>
                                <h3 className="job-company">
                                    {job.link ? (
                                        <a href={job.link} target="_blank" rel="noreferrer" className="pointer">
                                            {job.company} <i className="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                                        </a>
                                    ) : (
                                        job.company
                                    )}
                                </h3>
                                <p className="job-title">{job.title}</p>
                            </div>
                            <p className="job-period">{formatPeriod(job.period)}</p>
                        </div>
                        <ul className="job-points">
                            {job.points.map((point, pointIndex) => (
                                <li key={point}>
                                    <i className="fa-solid fa-code-commit" aria-hidden="true"></i>
                                    <span className="job-point-text">
                                        {highlightPoint(point, job.pointHighlights?.[pointIndex] ?? [])}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </li>
            ))}
        </ol>
    )
}

export default Experience
