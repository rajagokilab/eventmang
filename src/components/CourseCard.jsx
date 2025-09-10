// src/components/CourseCard.jsx
import React from 'react';
import PropTypes from 'prop-types';


function CourseCard({ course, enrolled, onEnroll }) {
const { id, title, price, instructor } = course; // destructuring props


return (
<article style={{ border: '1px solid #ddd', padding: 12, borderRadius: 8 }}>
<h3>{title}</h3>
<p>By: {instructor}</p>
<p>Price: ${price}</p>


{/* conditional rendering: only show if not enrolled */}
{!enrolled ? (
<button onClick={() => onEnroll(id)}>Enroll Now</button>
) : (
<span>Enrolled ✓</span>
)}
</article>
);
}


CourseCard.defaultProps = {
course: { instructor: 'No instructor assigned' },
};


CourseCard.propTypes = {
course: PropTypes.object.isRequired,
enrolled: PropTypes.bool,
onEnroll: PropTypes.func
};


export default CourseCard;