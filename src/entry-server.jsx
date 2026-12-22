import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import {
  SITE,
  PROJECTS,
  getProjectBySlug,
  buildHomeJsonLd,
  buildProjectJsonLd,
} from './data/portfolio.js';

export function renderRoute(routePath) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={routePath} />
    </StrictMode>,
  );

  const match = /^\/projects\/([^/]+)\/?$/.exec(routePath);
  const project = match ? getProjectBySlug(match[1]) : null;

  if (project) {
    return {
      html,
      meta: {
        title: `${project.title} | ${SITE.name}`,
        description: project.shortDescription,
        canonical: `${SITE.domain}/projects/${project.slug}/`,
        ogType: 'article',
        ogImage: `${SITE.domain}${SITE.heroImagePath}`,
        jsonLd: buildProjectJsonLd(project),
      },
    };
  }

  return {
    html,
    meta: {
      title: SITE.title,
      description: SITE.description,
      canonical: SITE.canonicalUrl,
      ogType: 'website',
      ogImage: `${SITE.domain}${SITE.heroImagePath}`,
      jsonLd: buildHomeJsonLd(),
    },
  };
}

export function getAllPrerenderRoutes() {
  return ['/', ...PROJECTS.map((project) => `/projects/${project.slug}/`)];
}
