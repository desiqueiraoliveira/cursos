import React, {useState} from 'react';
import API from '../services/api';
export default function Login({onLogin}){
  const [username,setUsername]=useState('');
  const [password,setPassword]=useState('');
  const submit = async (e)=>{ e.preventDefault();
    try{ const res = await API.post('/login',{username,password}); const token = res.data.access_token; API.attachToken(token); onLogin(token); }catch(err){ alert('erro ao logar'); }
  }
  return (<form onSubmit={submit}><h3>Login</h3><input placeholder='Usuário' value={username} onChange={e=>setUsername(e.target.value)} /><br/><input placeholder='Senha' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/><button>Entrar</button></form>);
}
