import React, {useEffect, useState} from 'react';
import API from '../services/api';
export default function CourseDetail({course, onBack}){
  const [detail,setDetail]=useState(null);
  useEffect(()=>{ if(!course) return; API.get('/courses/'+course.id).then(r=>setDetail(r.data)).catch(()=>alert('erro')); },[course]);
  const enroll = async ()=>{ try{ const tokenStored = localStorage.getItem('token'); API.attachToken(tokenStored); await API.post('/courses/'+course.id+'/enroll'); alert('inscrito'); }catch(e){ alert('erro ao inscrever'); } }
  if(!detail) return <div>Carregando...</div>
  return (<div><button onClick={onBack}>Voltar</button><h3>{detail.title}</h3><p>{detail.description}</p><button onClick={enroll}>Inscrever-se</button><h4>Aulas</h4><ul>{detail.lessons.map(l=>(<li key={l.id}><b>{l.title}</b><div style={{maxWidth:560}} dangerouslySetInnerHTML={{__html: l.video_url.includes('youtube') ? `<iframe width="560" height="315" src="${l.video_url}" frameborder="0" allowfullscreen></iframe>` : `<a href="${l.video_url}" target="_blank">Abrir vídeo</a>`}} /></li>))}</ul></div>);
}
