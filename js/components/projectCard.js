import { createElement } from '../utils/dom.js';

export function createProjectCard(project) {
  const card = createElement('article', 'project-card');

  const header = createElement('div', 'project-card__header');
  header.append(
    createElement('h3', 'project-card__title', project.name),
    createElement('span', 'badge', project.status)
  );

  const meta = createElement('p', 'project-card__meta', `${project.role} • ${project.involvement}`);
  const summary = createElement('p', 'project-card__summary', project.summary);

  const stack = createElement('ul', 'project-card__stack');
  project.stack.forEach((item) => {
    const li = createElement('li', 'chip', item);
    stack.appendChild(li);
  });

  const links = createElement('div', 'project-card__links');
  const repoLink = createElement('a', 'link-button', 'Repository');
  repoLink.href = project.repositoryUrl;
  const demoLink = createElement('a', 'link-button link-button--ghost', 'Demo');
  demoLink.href = project.demoUrl;

  links.append(repoLink, demoLink);
  card.append(header, meta, summary, stack, links);

  return card;
}
