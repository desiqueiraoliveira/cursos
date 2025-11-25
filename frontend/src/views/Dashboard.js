import React, {useEffect, useState} from 'react';
import API from '../services/api';
export default function Dashboard(){ const [courses,setCourses]=useState([]); useEffect(()=>{ const t = localStorage.getItem('token'); if(!t){ setCourses([]); return; } API.attachToken(t); API.get('/my-courses').then(r=>setCourses(r.data)).catch(()=>alert('erro')); },[]); return (<div><h3>Minha Área</h3><ul>{courses.map(c=><li key={c.id}>{c.title}</li>)}</ul></div>); }
