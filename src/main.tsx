import { StrictMode } from 'react' 
import { createRoot } from 'react-dom/client' 
import './index.css' 
/* import App from './App.tsx' */
/* import TodoApp from './component/Todolist' */
import GPAComponent from './component/gpa'

createRoot(document.getElementById('root')!).render( 
  <StrictMode> 
    <GPAComponent />
  </StrictMode>, 
)