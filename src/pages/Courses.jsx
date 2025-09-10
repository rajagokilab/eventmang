// src/pages/Courses.jsx
import React, { useState } from 'react';
import useFetchCourses from '../hooks/useFetchCourses';
import CourseCard from '../components/CourseCard';


export default function Courses() {
const { courses, loading } = useFetchCourses();
const [enrolledCourses, setEnrolledCourses] = useState([]); // track enrolled course ids


const handleEnroll = (courseId) => {
// prevent duplicate enroll
setEnrolledCourses((prev) => (prev.includes(courseId) ? prev : [...prev, courseId]));
};


if (loading) return <p>Loading courses…</p>;


return (
<section>
<h2>All Courses</h2>
{/* render list using map with keys and fragments */}
{courses.map((c) => (
<React.Fragment key={c.id}>
<CourseCard course={c} enrolled={enrolledCourses.includes(c.id)} onEnroll={handleEnroll} />
</React.Fragment>
))}
</section>
)
}