import type { Member, Task } from '../types';

export const TEAM: Member[] = [
  { id: 'u1', name: 'Camila Rojas', role: 'Project Manager', initials: 'CR', color: '#5e6ad2', isManager: true },
  { id: 'u2', name: 'Diego Fuentes', role: 'Frontend Developer', initials: 'DF', color: '#2f9e8f' },
  { id: 'u3', name: 'Marco Peña', role: 'Backend Developer', initials: 'MP', color: '#c2703d' },
  { id: 'u4', name: 'Sofía Herrera', role: 'Product Designer', initials: 'SH', color: '#a45fb0' },
];

export const DEFAULT_ACTIVE_USER_ID = 'u1';

export const MOCK_TASKS: Task[] = [
  {
    id: 'T-101',
    title: 'Corregir bug de autenticación SSO',
    description:
      'Los usuarios reportan cierre de sesión inesperado al renovar el token. Reproducir con el flujo de Google SSO y aplicar el fix en el refresh token.',
    status: 'in_progress',
    priority: 'high',
    assigneeId: 'u2',
    dueDate: '2026-12-09',
    createdAt: '2026-12-02T09:15:00.000Z',
  },
  {
    id: 'T-102',
    title: 'Integrar API de pagos con Stripe',
    description:
      'Configurar checkout, webhooks de confirmación y manejo de reintentos ante fallos de red.',
    status: 'pending',
    priority: 'high',
    assigneeId: 'u3',
    dueDate: '2026-12-12',
    createdAt: '2026-12-03T11:40:00.000Z',
  },
  {
    id: 'T-103',
    title: 'Rediseñar flujo de onboarding',
    description:
      'Simplificar de 5 a 3 pasos la bienvenida inicial y validar con 5 usuarios en un test de usabilidad.',
    status: 'in_progress',
    priority: 'high',
    assigneeId: 'u4',
    dueDate: '2026-12-15',
    createdAt: '2026-12-01T08:00:00.000Z',
  },
  {
    id: 'T-104',
    title: 'Preparar demo para el cliente',
    description:
      'Guion de 10 minutos, datos de prueba y ensayo con el equipo antes del viernes.',
    status: 'pending',
    priority: 'high',
    assigneeId: 'u1',
    dueDate: '2026-12-11',
    createdAt: '2026-12-05T16:20:00.000Z',
  },
  {
    id: 'T-105',
    title: 'Refactorizar módulo de notificaciones',
    description:
      'Unificar canales (in-app, email) en un servicio único y añadir plantillas tipadas.',
    status: 'pending',
    priority: 'medium',
    assigneeId: 'u2',
    dueDate: '2026-12-18',
    createdAt: '2026-12-04T10:10:00.000Z',
  },
  {
    id: 'T-106',
    title: 'Corregir layout responsive en tablet',
    description:
      'El tablero se desborda entre 768px y 1024px; revisar el grid y el scroll horizontal.',
    status: 'in_progress',
    priority: 'medium',
    assigneeId: 'u4',
    dueDate: '2026-12-13',
    createdAt: '2026-12-06T12:00:00.000Z',
  },
  {
    id: 'T-107',
    title: 'Actualizar copy de emails transaccionales',
    description:
      'Reescribir asuntos y cuerpo de 6 emails con el tono de marca, pendiente de revisión de la PM.',
    status: 'pending',
    priority: 'medium',
    assigneeId: 'u1',
    dueDate: '2026-12-16',
    createdAt: '2026-12-07T09:30:00.000Z',
  },
  {
    id: 'T-108',
    title: 'Configurar pipeline CI/CD',
    description:
      'Build, lint y tests automáticos en cada PR con despliegue automático a staging.',
    status: 'completed',
    priority: 'medium',
    assigneeId: 'u3',
    dueDate: '2026-12-03',
    createdAt: '2026-11-28T14:00:00.000Z',
  },
  {
    id: 'T-109',
    title: 'Maquetar landing page en Figma',
    description:
      'Versión desktop y mobile, con estados de hover y guías de espaciado documentadas.',
    status: 'completed',
    priority: 'medium',
    assigneeId: 'u4',
    dueDate: '2026-12-05',
    createdAt: '2026-11-30T10:00:00.000Z',
  },
  {
    id: 'T-110',
    title: 'Escribir documentación del API REST',
    description:
      'Endpoints, ejemplos de request/response y códigos de error principales.',
    status: 'pending',
    priority: 'low',
    assigneeId: 'u3',
    dueDate: '2026-12-22',
    createdAt: '2026-12-08T15:45:00.000Z',
  },
  {
    id: 'T-111',
    title: 'Revisar accesibilidad WCAG de componentes',
    description:
      'Contraste, navegación por teclado y foco visible en los 12 componentes base.',
    status: 'pending',
    priority: 'low',
    assigneeId: 'u4',
    dueDate: '2026-12-24',
    createdAt: '2026-12-08T17:00:00.000Z',
  },
  {
    id: 'T-112',
    title: 'Optimizar carga de imágenes',
    description:
      'Convertir a WebP, lazy loading y tamaños responsive; objetivo LCP < 2.5s.',
    status: 'completed',
    priority: 'low',
    assigneeId: 'u2',
    dueDate: '2026-12-06',
    createdAt: '2026-11-27T09:00:00.000Z',
  },
  {
    id: 'T-113',
    title: 'Planificar sprint 12',
    description:
      'Priorizar backlog, estimar con el equipo y cerrar la agenda de la ceremonia.',
    status: 'completed',
    priority: 'high',
    assigneeId: 'u1',
    dueDate: '2026-12-08',
    createdAt: '2026-11-26T08:30:00.000Z',
  },
];
