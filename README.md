# Projeto: Plataforma de Cursos (estudante)

Este projeto é um exemplo simples, no estilo "feito por um estudante", para aprender como construir
uma aplicação com backend em Flask (Python) e um frontend leve em HTML/JS que consome a API.

## Estrutura do projeto

meuprojeto/
├─ backend/
│  ├─ app.py               # API Flask
│  ├─ requirements.txt
│  └─ Dockerfile (opcional)
├─ frontend/
│  ├─ index.html
│  ├─ curso.html
│  ├─ login.html
│  ├─ aluno.html
│  ├─ style.css
│  └─ script.js
└─ docker-compose.yml

## Requisitos (Ubuntu)
- python3 (3.8+ recomendado)
- docker & docker-compose (opcional, para rodar com containers)

## Instalação e execução (Ubuntu) - maneira simples (sem Docker)

### 1) Backend
cd meuprojeto/backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python app.py

O backend ficará em: http://127.0.0.1:5000

### 2) Frontend (arquivo estático)
Abra o arquivo frontend/index.html no navegador (duplo clique ou file:///...).
Ele irá consumir a API no endereço http://127.0.0.1:5000

## Usuários de exemplo (seed)
- instrutor: prof / senha
- aluno: aluno / senha
