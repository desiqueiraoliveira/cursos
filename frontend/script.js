const API = "http://127.0.0.1:5000/api";

function renderCoursesList(courses){
  const lista = document.getElementById('lista');
  if(!lista) return;
  lista.innerHTML = '';
  courses.forEach(c => {
    const d = document.createElement('div');
    d.className = 'card';
    d.innerHTML = `
      <h3>${c.title}</h3>
      <p>${c.description || ''}</p>
      <a href="curso.html?id=${c.id}">Abrir curso</a>
    `;
    lista.appendChild(d);
  });
}

function loadCourses(){
  fetch(API + '/courses')
    .then(r => r.json())
    .then(renderCoursesList)
    .catch(console.error);
}

function loadCourseDetail(){
  const p = new URLSearchParams(location.search);
  const id = p.get('id');
  if(!id) return;

  fetch(API + '/courses/' + id)
    .then(r => r.json())
    .then(c => {
      document.getElementById('titulo').innerText = c.title;

      const aulas = document.getElementById('aulas');
      aulas.innerHTML = '';

      c.lessons.forEach(l => {
        const d = document.createElement('div');
        d.className = 'card';
        d.innerHTML = `
          <h4>${l.title}</h4>
          <iframe width="420" height="236" src="${l.video_url}" frameborder="0" allowfullscreen></iframe>
        `;
        aulas.appendChild(d);
      });
    })
    .catch(console.error);
}

function login(){
  const email = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  fetch(API + '/login', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({email, password})
  })
  .then(r => r.json())
  .then(d => {
    if(d.user_id){
      localStorage.setItem('user_id', d.user_id);
      location.href='aluno.html';
    } else {
      document.getElementById('msg').innerText = d.error || 'Erro';
    }
  })
  .catch(console.error);
}

function loadMe(){
  const id = localStorage.getItem('user_id');
  if(!id){
    document.getElementById('meu').innerText = "Faça login.";
    return;
  }

  document.getElementById('meu').innerText = "Seu ID: " + id;

  // Apenas demonstração
  document.getElementById('meus-cursos').innerHTML = `
    <h3>Seus cursos (exemplo)</h3>
    <p>Você pode matricular o usuário depois.</p>
  `;
}

if(location.pathname.endsWith('index.html') || location.pathname === '/') loadCourses();
if(location.pathname.endsWith('curso.html')) loadCourseDetail();
if(location.pathname.endsWith('aluno.html')) loadMe();
