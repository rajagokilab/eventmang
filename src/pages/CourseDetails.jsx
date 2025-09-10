// src/pages/CourseDetails.jsx
import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';
import { mockCourses } from '../api/mockCourses';


export default function CourseDetails() {
const { courseId } = useParams();
const course = mockCourses.find((c) => c.id === courseId);


if (!course) return <p>Course not found</p>;


return (
<div>
<h2>{course.title}</h2>
<p>Instructor: {course.instructor || 'No instructor assigned'}</p>


<h3>Lessons</h3>
<ul>
{course.lessons.map((lesson) => (
<li key={lesson.id}>
<Link to={`lessons/${lesson.id}`}>{lesson.title} ({lesson.duration})</Link>
</li>
))}
</ul>


{/* Nested route outlet for /courses/:courseId/lessons/:lessonId */}
<Outlet />
</div>
);
}