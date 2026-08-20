export interface Task {
  id: number;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
  dueDate: string;
}

export const SAMPLE_TASKS: Task[] = [
  {
    id: 1,
    title: 'Design login page',
    description: 'Create wireframes and a mock.',
    priority: 'high',
    completed: false,
    dueDate: '2026-08-25',
  },
  {
    id: 2,
    title: 'Set up CI pipeline',
    description: 'Run lint and tests on every PR.',
    priority: 'medium',
    completed: true,
    dueDate: '2026-08-18',
  },
  {
    id: 3,
    title: 'Write onboarding docs',
    description: 'Document setup for new engineers.',
    priority: 'low',
    completed: false,
    dueDate: '2026-09-01',
  },
];
