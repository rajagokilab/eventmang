// src/pages/LessonView.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { mockCourses } from '../api/mockCourses';


export default function LessonView() {
const { courseId, lessonId } = useParams();
const course = mockCourses.find((c) => c.id === courseId);
const lesson = course?.lessons?.find((l) => l.id === lessonId);


if (!lesson) return <p>Lesson not found</p>;


return (
<article>
<h4>{lesson.title}</h4>
<p>{lesson.content}</p>
</article>
);
}