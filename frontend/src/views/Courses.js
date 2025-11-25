import React, {useEffect, useState} from 'react';
import API from '../services/api';
export default function Courses({onOpen}){
  const [courses,setCourses]=useState([]);
  useEffect(()=>{ API.get('/courses').then(r=>setCourses(r.data)).catch(()=>alert('erro')); },[]);
  return (<div><h3>Cursos</h3><ul>{courses.map(c=>(<li key={c.id}><b>{c.title}</b> - {c.description}<button onClick={()=>onOpen(c)}>Abrir</button></li>))}</ul></div>);
}
