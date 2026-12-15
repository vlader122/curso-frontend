const people = {
  R: { name: 'R. Rivera', initials: 'R', className: 'avatar-r' },
  M: { name: 'Mateo', initials: 'M', className: 'avatar-m' },
  C: { name: 'Camila', initials: 'C', className: 'avatar-c' },
  A: { name: 'Andrés', initials: 'A', className: 'avatar-a' }
};
const projects = {
  web: { name: 'Rediseño web', color: '#917df1' },
  app: { name: 'App móvil', color: '#f5a25c' },
  campaign: { name: 'Campaña Q4', color: '#57a4e7' }
};
const initialTasks = [
  { id: 1, title: 'Definir estructura de navegación', description: 'Acordar jerarquía y etiquetas principales del sitio.', project: 'web', assignee: 'R', status: 'progreso', priority: 'alta', due: '2026-12-12', comments: 4 },
  { id: 2, title: 'Revisar propuesta visual', description: 'Compartir comentarios sobre la primera propuesta de diseño.', project: 'web', assignee: 'M', status: 'progreso', priority: 'media', due: '2026-12-14', comments: 2 },
  { id: 3, title: 'Preparar contenido de portada', description: '', project: 'web', assignee: 'C', status: 'pendiente', priority: 'baja', due: '2026-12-18', comments: 0 },
  { id: 4, title: 'Prototipo de pantalla de inicio', description: 'Crear la versión interactiva para presentar al equipo.', project: 'app', assignee: 'C', status: 'progreso', priority: 'alta', due: '2026-12-11', comments: 6 },
  { id: 5, title: 'Documentar flujo de registro', description: '', project: 'app', assignee: 'R', status: 'pendiente', priority: 'media', due: '2026-12-16', comments: 1 },
  { id: 6, title: 'Ajustar iconos de la app', description: '', project: 'app', assignee: 'A', status: 'completada', priority: 'baja', due: '2026-12-09', comments: 3 },
  { id: 7, title: 'Calendario de publicaciones', description: 'Definir fechas y canales para las próximas publicaciones.', project: 'campaign', assignee: 'M', status: 'pendiente', priority: 'alta', due: '2026-12-13', comments: 2 },
  { id: 8, title: 'Aprobar piezas para redes', description: '', project: 'campaign', assignee: 'R', status: 'completada', priority: 'media', due: '2026-12-08', comments: 5 },
  { id: 9, title: 'Informe de resultados de campaña', description: '', project: 'campaign', assignee: 'A', status: 'progreso', priority: 'baja', due: '2026-12-20', comments: 0 }
];
const statusNames = { pendiente: 'Pendientes', progreso: 'En progreso', completada: 'Completadas' };
const priorityNames = { alta: 'Alta', media: 'Media', baja: 'Baja' };
const statusKeys = ['pendiente', 'progreso', 'completada'];
let tasks;
try { tasks = JSON.parse(localStorage.getItem('teamflow-tasks')) || initialTasks; } catch { tasks = initialTasks; }
let role = 'pm';
let view = 'board';
let statusFilter = 'all';
let assigneeFilter = 'all';

const $ = (selector) => document.querySelector(selector);
const board = $('#boardView');
const list = $('#listView');
const dialog = $('#taskDialog');
const save = () => localStorage.setItem('teamflow-tasks', JSON.stringify(tasks));
const safe = (value) => String(value || '').replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const dateLabel = (value) => {
  if (!value) return 'Sin fecha';
  const date = new Date(`${value}T12:00:00`);
  return new Intl.DateTimeFormat('es-BO', { day: 'numeric', month: 'short' }).format(date).replace('.', '');
};
const personAvatar = (id, extra = '') => {
  const person = people[id] || people.R;
  return `<span class="avatar ${person.className} ${extra}" title="${safe(person.name)}">${person.initials}</span>`;
};
const visibleTasks = () => {
  const query = $('#searchInput').value.trim().toLocaleLowerCase('es');
  const priority = $('#priorityFilter').value;
  return tasks.filter((task) => {
    if (role === 'member' && task.assignee !== 'R') return false;
    if (assigneeFilter !== 'all' && task.assignee !== assigneeFilter) return false;
    if (statusFilter !== 'all' && task.status !== statusFilter) return false;
    if (priority !== 'all' && task.priority !== priority) return false;
    const project = projects[task.project]?.name || '';
    return !query || `${task.title} ${task.description} ${project} ${people[task.assignee]?.name}`.toLocaleLowerCase('es').includes(query);
  }).sort((a, b) => {
    const mode = $('#sortSelect').value;
    if (mode === 'due') return (a.due || '9999').localeCompare(b.due || '9999');
    if (mode === 'title') return a.title.localeCompare(b.title, 'es');
    const rank = { alta: 0, media: 1, baja: 2 };
    return rank[a.priority] - rank[b.priority] || (a.due || '9999').localeCompare(b.due || '9999');
  });
};

function renderSummary(items) {
  const counts = Object.fromEntries(statusKeys.map((key) => [key, items.filter((task) => task.status === key).length]));
  $('#summaryRow').innerHTML = `<span class="summary-item"><strong>${items.length}</strong> tareas</span><span class="summary-item"><i class="summary-dot" style="background:#9a9ca6"></i><strong>${counts.pendiente}</strong> pendientes</span><span class="summary-item"><i class="summary-dot" style="background:#8a75ee"></i><strong>${counts.progreso}</strong> en progreso</span><span class="summary-item"><i class="summary-dot" style="background:#58b889"></i><strong>${counts.completada}</strong> completadas</span>`;
  $('#navCount').textContent = tasks.filter((task) => role === 'pm' || task.assignee === 'R').length;
}
function taskCard(task) {
  const project = projects[task.project] || projects.web;
  const overdue = task.due && task.due < new Date().toISOString().slice(0, 10) && task.status !== 'completada';
  return `<article class="task-card" data-id="${task.id}">
    <div class="task-project"><i style="background:${project.color}"></i>${safe(project.name)}</div>
    <h3>${safe(task.title)}</h3>${task.description ? `<p class="task-description">${safe(task.description)}</p>` : ''}
    <div class="task-meta"><div class="task-meta-left"><span class="priority-pill priority-${task.priority}">${priorityNames[task.priority]}</span><span class="due-date ${overdue ? 'overdue' : ''}">◷ ${dateLabel(task.due)}</span></div>${personAvatar(task.assignee, 'task-assignee')}</div>
    <div class="task-card-footer"><span class="task-comments">☰ ${task.comments || 0}</span><select class="task-status-select status-${task.status}" data-task-status="${task.id}" aria-label="Cambiar estado de ${safe(task.title)}">${statusKeys.map((key) => `<option value="${key}" ${task.status === key ? 'selected' : ''}>${statusNames[key]}</option>`).join('')}</select></div>
  </article>`;
}
function renderBoard(items) {
  board.innerHTML = statusKeys.map((status) => {
    const columnTasks = items.filter((task) => task.status === status);
    const markerClass = status === 'pendiente' ? 'marker-todo' : status === 'progreso' ? 'marker-progress' : 'marker-done';
    return `<section class="board-column"><header class="column-head"><i class="column-marker ${markerClass}"></i><h2>${statusNames[status]}</h2><span class="column-count">${columnTasks.length}</span><button class="column-add" data-add-status="${status}" aria-label="Añadir tarea a ${statusNames[status]}">+</button></header>${columnTasks.length ? columnTasks.map(taskCard).join('') : '<div class="empty-column">No hay tareas por aquí</div>'}</section>`;
  }).join('');
}
function renderList(items) {
  list.innerHTML = `<div class="list-header"><span>Tarea</span><span>Responsable</span><span>Prioridad</span><span>Fecha límite</span><span>Estado</span></div>${items.map((task) => `<div class="list-row" data-id="${task.id}"><span class="list-title">${safe(task.title)} <small style="display:block;color:#a0a2ac;font-size:9px;font-weight:400;margin-top:3px">${safe(projects[task.project]?.name || '')}</small></span><span class="list-assignee">${personAvatar(task.assignee)}${safe(people[task.assignee]?.name || '')}</span><span><i class="priority-pill priority-${task.priority}">${priorityNames[task.priority]}</i></span><span>${dateLabel(task.due)}</span><select class="task-status-select status-${task.status}" data-task-status="${task.id}" aria-label="Cambiar estado">${statusKeys.map((key) => `<option value="${key}" ${task.status === key ? 'selected' : ''}>${statusNames[key]}</option>`).join('')}</select></div>`).join('')}${items.length ? '' : '<div class="empty-column">No se encontraron tareas</div>'}`;
}
function render() {
  const items = visibleTasks();
  $('#pageTitle').textContent = role === 'pm' ? 'Tablero del equipo' : 'Mis tareas';
  $('#pageSubtitle').textContent = role === 'pm' ? 'Organiza el trabajo y mantén a todos en sintonía.' : 'Aquí puedes ver y organizar las tareas que tienes asignadas.';
  renderSummary(items);
  board.hidden = view !== 'board';
  list.hidden = view !== 'list';
  renderBoard(items);
  renderList(items);
}
function openDialog(status = 'pendiente') {
  $('#taskForm').reset();
  $('#taskForm').elements.status.value = status;
  if (role === 'member') $('#taskForm').elements.assignee.value = 'R';
  dialog.showModal();
  $('#taskForm').elements.title.focus();
}
function changeStatus(event) {
  const select = event.target.closest('[data-task-status]');
  if (!select) return;
  const task = tasks.find((item) => item.id === Number(select.dataset.taskStatus));
  if (task) { task.status = select.value; save(); render(); }
}

document.querySelectorAll('[data-role]').forEach((button) => button.addEventListener('click', () => {
  role = button.dataset.role;
  assigneeFilter = 'all';
  document.querySelectorAll('[data-role]').forEach((item) => item.classList.toggle('active', item === button));
  render();
}));
document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => {
  view = button.dataset.view;
  document.querySelectorAll('[data-view]').forEach((item) => item.classList.toggle('selected', item === button));
  render();
}));
$('#searchInput').addEventListener('input', render);
$('#priorityFilter').addEventListener('change', render);
$('#sortSelect').addEventListener('change', render);
$('#filterStatusBtn').addEventListener('click', () => { $('#statusFilters').hidden = !$('#statusFilters').hidden; });
document.querySelectorAll('[data-status]').forEach((button) => button.addEventListener('click', () => {
  statusFilter = button.dataset.status;
  document.querySelectorAll('[data-status]').forEach((item) => item.classList.toggle('active', item === button));
  render();
}));
$('#assigneeFilter').addEventListener('click', () => {
  const choices = role === 'pm' ? ['all', 'R', 'M', 'C', 'A'] : ['all', 'R'];
  assigneeFilter = choices[(choices.indexOf(assigneeFilter) + 1) % choices.length];
  $('#assigneeFilter').title = assigneeFilter === 'all' ? 'Filtrar por responsable: todos' : `Filtrando por ${people[assigneeFilter].name}`;
  render();
});
board.addEventListener('change', changeStatus);
list.addEventListener('change', changeStatus);
board.addEventListener('click', (event) => { const button = event.target.closest('[data-add-status]'); if (button) openDialog(button.dataset.addStatus); });
$('#newTaskBtn').addEventListener('click', () => openDialog());
$('#closeDialog').addEventListener('click', () => dialog.close());
$('#cancelDialog').addEventListener('click', () => dialog.close());
$('#taskForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  tasks.unshift({ id: Date.now(), title: data.get('title').trim(), description: data.get('description').trim(), project: 'web', assignee: data.get('assignee'), status: data.get('status'), priority: data.get('priority'), due: data.get('due'), comments: 0 });
  save();
  dialog.close();
  render();
});
$('#myTasksNav').addEventListener('click', () => { role = 'member'; document.querySelector('[data-role="member"]').click(); });
$('#teamNav').addEventListener('click', () => { role = 'pm'; document.querySelector('[data-role="pm"]').click(); });
document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('#searchInput').focus(); }
  if (event.key === 'Escape' && dialog.open) dialog.close();
});
render();
