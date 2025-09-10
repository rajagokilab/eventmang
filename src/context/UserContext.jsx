// src/context/UserContext.jsx
import React, { createContext, useState } from 'react';


export const UserContext = createContext(null);


export function UserProvider({ children }) {
const [user, setUser] = useState(null); // example: { id, name, email }


const login = (profile) => {
setUser(profile);
// side-effect: update document title
document.title = `Logged in — ${profile.name}`;
};


const logout = () => {
setUser(null);
document.title = 'My LMS';
};


return (
<UserContext.Provider value={{ user, login, logout }}>
{children}
</UserContext.Provider>
);
}