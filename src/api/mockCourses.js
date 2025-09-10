export const mockCourses = [
{
id: 'c1',
title: 'React for Beginners',
price: 29.99,
instructor: 'Alex Martin',
lessons: [
{ id: 'l1', title: 'Intro to React', content: 'Welcome!', duration: '10:00' },
{ id: 'l2', title: 'JSX & Components', content: 'JSX basics', duration: '18:00' }
]
},
{
id: 'c2',
title: 'Advanced React Patterns',
price: 49.99,
instructor: '', // demonstrate default prop fallback
lessons: [
{ id: 'l1', title: 'Hooks Deep Dive', content: 'useEffect nuances', duration: '25:00' }
]
}
];