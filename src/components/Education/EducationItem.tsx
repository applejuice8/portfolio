import { useTheme } from '../../context/ThemeContext'
import { getImage } from '../../lib/assets'
import { logoFile } from '../../lib/logos'
import type { Education } from '../../data/types'

function EducationItem({ name, programme, gradeLabel, grade, period, logos }: Education) {
    const { isLight } = useTheme()

    return (
        <li className="education">
            <div className="logo-container">
                {logos.map((item, index) => (
                    <img key={index}
                    src={getImage('education', logoFile(item, isLight))}
                    alt={item.name}
                    className="school-logo"
                    />
                ))}
            </div>

            <div className="education-details">
                <div className="education-period">
                    <span className="education-dates">{period.start} – {period.end}</span>
                    {period.note && <span className="education-note">{period.note}</span>}
                </div>
                <h3 className="programme">{programme}</h3>
                <p className="school-name">{name}</p>
                <p className="grade">{gradeLabel} {grade}</p>
            </div>
        </li>
    )
}

export default EducationItem
