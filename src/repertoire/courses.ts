import type { Lesson, LessonModule } from './types';
import { LONDON_MODULES, LONDON_BASE_SEQUENCE } from './london/curriculum';
import { LONDON_LESSONS } from './london/lessons';
import { CARO_KANN_MODULES, CARO_KANN_BASE_SEQUENCE } from './caroKann/curriculum';
import { CARO_KANN_LESSONS } from './caroKann/lessons';
import { SLAV_MODULES, SLAV_BASE_SEQUENCE } from './slav/curriculum';
import { SLAV_LESSONS } from './slav/lessons';

export type CourseId = 'london' | 'caro-kann' | 'slav';

export type Course = {
  id: CourseId;
  title: string;
  sideLabel: string;
  description: string;
  modules: LessonModule[];
  lessons: Lesson[];
  baseSequence: readonly string[];
};

/** Os três cursos do repertório, pela ordem do percurso. */
export const COURSES: Course[] = [
  {
    id: 'london',
    title: 'London System',
    sideLabel: 'Brancas',
    description: 'Curso completo com 12 módulos: teoria, variantes principais, posições interativas, teste de compreensão e treino de meio-jogo.',
    modules: LONDON_MODULES,
    lessons: LONDON_LESSONS,
    baseSequence: LONDON_BASE_SEQUENCE,
  },
  {
    id: 'caro-kann',
    title: 'Caro-Kann',
    sideLabel: 'Pretas contra 1.e4',
    description: 'Curso completo com 9 módulos: estrutura inicial, bispo de casas claras, avanço, Karpov, Panov, Fantasia, dois cavalos e treino de meio-jogo.',
    modules: CARO_KANN_MODULES,
    lessons: CARO_KANN_LESSONS,
    baseSequence: CARO_KANN_BASE_SEQUENCE,
  },
  {
    id: 'slav',
    title: 'Slav Defense',
    sideLabel: 'Pretas contra 1.d4',
    description: 'Curso completo com 9 módulos: estrutura ...d5 e ...c6, desenvolvimento, troca, linha principal, Geller, 6.Ne5, Slav lenta e treino de meio-jogo.',
    modules: SLAV_MODULES,
    lessons: SLAV_LESSONS,
    baseSequence: SLAV_BASE_SEQUENCE,
  },
];

export const DEFAULT_COURSE_ID: CourseId = 'london';

export function findCourse(id: string | null): Course {
  return COURSES.find((course) => course.id === id) ?? COURSES.find((course) => course.id === DEFAULT_COURSE_ID)!;
}

export function allLessons(): Lesson[] {
  return COURSES.flatMap((course) => course.lessons);
}

/** Link para um módulo. O curso London não precisa do parâmetro `curso` (é o curso predefinido). */
export function lessonHref(courseId: CourseId, moduleId: string): string {
  return courseId === DEFAULT_COURSE_ID
    ? `/aprender?modulo=${moduleId}`
    : `/aprender?curso=${courseId}&modulo=${moduleId}`;
}

export function courseHref(courseId: CourseId): string {
  return courseId === DEFAULT_COURSE_ID ? '/aprender' : `/aprender?curso=${courseId}`;
}

export function courseProgress(course: Course, progress: Record<string, { completed: boolean }>): number {
  return course.lessons.filter((lesson) => progress[lesson.id]?.completed).length;
}
