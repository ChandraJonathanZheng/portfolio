import { projects, filterOptions } from './data/projects.js';
import { createProjectCard } from './components/projectCard.js';

const state = {
  activeFilter: 'All',
  searchTerm: ''
};

const projectGrid = document.getElementById('project-grid');
const projectCount = document.getElementById('project-count');
const filterContainer = document.getElementById('filters');
const searchInput = document.getElementById('search-input');
const emptyState = document.getElementById('empty-state');

function matchesFilter(project) {
  return state.activeFilter === 'All' || project.involvement === state.activeFilter;
}

function matchesSearch(project) {
  const text = [project.name, project.role, project.summary, ...project.stack]
    .join(' ')
    .toLowerCase();
  return text.includes(state.searchTerm.toLowerCase());
}

function getVisibleProjects() {
  return projects.filter((project) => matchesFilter(project) && matchesSearch(project));
}

function renderProjects() {
  const visibleProjects = getVisibleProjects();
  projectGrid.replaceChildren(...visibleProjects.map(createProjectCard));
  projectCount.textContent = `${visibleProjects.length} of ${projects.length} shown`;
  emptyState.hidden = visibleProjects.length > 0;
}

function renderFilters() {
  filterContainer.replaceChildren(
    ...filterOptions.map((option) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `filter-btn ${option === state.activeFilter ? 'is-active' : ''}`;
      button.textContent = option;
      button.addEventListener('click', () => {
        state.activeFilter = option;
        renderFilters();
        renderProjects();
      });
      return button;
    })
  );
}

searchInput.addEventListener('input', (event) => {
  state.searchTerm = event.target.value.trim();
  renderProjects();
});

renderFilters();
renderProjects();
