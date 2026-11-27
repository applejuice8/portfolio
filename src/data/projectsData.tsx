import { Project } from './types'

/**
 * The points are the source of truth and are worded as on the resume (public/resume.pdf).
 * `description` is built from them, so the two cannot drift apart.
 */
const withDescription = (project: Omit<Project, 'description'>): Project => ({
    ...project,
    description: project.points.join(' '),
})

const projectsData: Project[] = [
    {
        name: 'Spam Detection API',
        points: [
            'A FastAPI backend serving a scikit-learn Naives Bayes classifier equipped with JWT, API key auth, Redis caching and Prometheus monitoring metrics',
            'Deployed using Docker, Render, Upstash (Redis), Neon (Postgres) and Grafana Cloud',
        ],
        tags: ['Python', 'FastAPI', 'Scikit-learn', 'SQLAlchemy', 'Redis', 'Prometheus', 'Grafana', 'REST API', 'Machine Learning'],
        image: 'spam-detection-api.png',
        link: 'https://github.com/applejuice8/spam-detection-api',
        featured: true,
    },
    {
        name: 'ML Model API',
        points: [
            'A FastAPI service serving a scikit-learn spam classifier (TF-IDF + MLPClassifier, tuned via RandomizedSearchCV) on the UCI SMS Spam Dataset.',
            'Implemented API key auth (Argon2id) and SQLAlchemy for secure, tracked model inference requests.',
        ],
        tags: ['Python', 'FastAPI', 'Scikit-learn', 'SQLAlchemy', 'REST API', 'Machine Learning'],
        image: 'ml-model-api.png',
        link: 'https://github.com/applejuice8/ml-model-api',
        featured: true,
    },
    {
        name: 'Spam Classifier',
        points: [
            'Trained a spam classification model in scikit-learn using RandomizedSearchCV to tune hyperparameters across CountVectorizer and TF-IDF pipelines with multiple classifiers.',
            'Identified MLPClassifier as the top performer with both vectorizers, achieving ~97.5% accuracy on the Kaggle Spam Email Dataset.',
        ],
        tags: ['Python', 'Scikit-learn', 'Machine Learning', 'Classification'],
        image: 'spam-classifier.jpeg',
        link: 'https://github.com/applejuice8/spam-classifier',
        featured: true,
    },

].map(withDescription)

export default projectsData
