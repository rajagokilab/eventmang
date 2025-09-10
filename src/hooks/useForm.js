// src/hooks/useForm.js
import { useReducer } from 'react';


function formReducer(state, action) {
switch (action.type) {
case 'CHANGE':
return { ...state, values: { ...state.values, [action.field]: action.value } };
case 'SET_ERRORS':
return { ...state, errors: action.errors };
case 'RESET':
return action.initial;
default:
return state;
}
}


export default function useForm(initial = { values: {}, errors: {} }) {
const [state, dispatch] = useReducer(formReducer, { values: initial.values || {}, errors: initial.errors || {} });


const handleChange = (e) => {
const { name, value } = e.target;
dispatch({ type: 'CHANGE', field: name, value });
};


const setErrors = (errors) => dispatch({ type: 'SET_ERRORS', errors });


const reset = (initialState = initial) => dispatch({ type: 'RESET', initial: initialState });


return { values: state.values, errors: state.errors, handleChange, setErrors, reset };
}