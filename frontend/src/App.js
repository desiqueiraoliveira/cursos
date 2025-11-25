import React, {useState} from 'react';
import Login from './views/Login';
import Register from './views/Register';
import Courses from './views/Courses';
import CourseDetail from './views/CourseDetail';
import Dashboard from './views/Dashboard';
import api from './services/api';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [view, setView] = useState('courses');
  const [selectedCourse, setSelectedCourse] = useState(null);
  api.attachToken(token);
  return (
    <div style={{padding:20,fontFamily:'Arial'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <h2>Plataforma de Cursos</h2>
        <nav>
          <button onClick={()=>setView('courses')}>Cursos</button>
          <button onClick={()=>setView('dashboard')}>Minha Área</button>
          {!token ? <><button onClick={()=>setView('login')}>Login</button><button onClick={()=>setView('register')}>Registrar</button></> :
            <button onClick={()=>{setToken(''); localStorage.removeItem('token'); setView('courses')}}>Logout</button>}
        </nav>
      </header>
      <main style={{marginTop:20}}>
        {view==='login' && <Login onLogin={(t)=>{setToken(t); localStorage.setItem('token', t); api.attachToken(t); setView('courses');}} />}
        {view==='register' && <Register onRegistered={()=>setView('login')} />}
        {view==='courses' && <Courses onOpen={(c)=>{setSelectedCourse(c); setView('course');}} />}
        {view==='course' && <CourseDetail course={selectedCourse} onBack={()=>setView('courses')} />}
        {view==='dashboard' && <Dashboard />}
      </main>
    </div>
  );
}

export default App;
