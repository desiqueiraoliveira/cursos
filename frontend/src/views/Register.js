import React, {useState} from 'react';
import API from '../services/api';
export default function Register({onRegistered}){
  const [username,setUsername]=useState(''); const [password,setPassword]=useState(''); const [isInstructor,setIsInstructor]=useState(false);
  const submit = async (e)=>{ e.preventDefault(); try{ await API.post('/register',{username,password,is_instructor:isInstructor}); alert('registrado'); onRegistered(); }catch(err){ alert('erro ao registrar'); } }
  return (<form onSubmit={submit}><h3>Registrar</h3><input placeholder='Usuário' value={username} onChange={e=>setUsername(e.target.value)} /><br/><input placeholder='Senha' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/><label><input type='checkbox' checked={isInstructor} onChange={e=>setIsInstructor(e.target.checked)} /> Sou instrutor</label><br/><button>Registrar</button></form>);
}
