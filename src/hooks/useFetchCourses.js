// src/hooks/useFetchCourses.js
import { useState, useEffect } from 'react';
import { mockCourses } from '../api/mockCourses';


export default function useFetchCourses() {
const [courses, setCourses] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);


useEffect(() => {
let mounted = true;
setLoading(true);


// simulate a fetch with timeout
const id = setTimeout(() => {
if (!mounted) return;
setCourses(mockCourses);
setLoading(false);
}, 500);


// cleanup
return () => {
mounted = false;
clearTimeout(id);
};
}, []); // [] -> initial fetch only


const refetch = () => {
setLoading(true);
setTimeout(() => {
setCourses(mockCourses);
setLoading(false);
}, 300);
};


return { courses, loading, error, refetch, setCourses };
}