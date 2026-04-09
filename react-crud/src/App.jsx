import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import UserList from "./components/UserList";

function App() {
    return (
        <div>
            <h1>React CRUD with Spring Boot</h1>
            <UserList />
        </div>
    );
}

export default App;