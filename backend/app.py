from flask import Flask, request, jsonify
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
CORS(app)

# CONFIG DB
app.config["SQLALCHEMY_DATABASE_URI"] = "sqlite:///app.db"
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False

db = SQLAlchemy(app)

# ========================
# MODELS
# ========================

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(200), unique=True, nullable=False)
    password = db.Column(db.String(300), nullable=False)

class Course(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200))
    description = db.Column(db.String(500))

class Lesson(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    course_id = db.Column(db.Integer, db.ForeignKey("course.id"))
    title = db.Column(db.String(200))
    video_url = db.Column(db.String(500))


# ========================
# INIT DATABASE + SEED
# ========================

def init_db():
    with app.app_context():
        db.drop_all()
        db.create_all()

        c1 = Course(title="Curso de Python", description="Aprenda Python do zero")
        c2 = Course(title="Curso de Linux", description="Comandos essenciais do Linux")

        db.session.add_all([c1, c2])
        db.session.commit()

        l1 = Lesson(course_id=c1.id, title="Introdução ao Python", video_url="https://youtube.com/embed/kqtD5dpn9C8")
        l2 = Lesson(course_id=c2.id, title="Comandos básicos", video_url="https://youtube.com/embed/1Y7c8WQqsAw")

        db.session.add_all([l1, l2])
        db.session.commit()

        print("Banco criado com dados iniciais!")


# ========================
# ROTAS USER
# ========================

@app.route("/api/register", methods=["POST"])
def register():
    data = request.json or {}

    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Email e senha são obrigatórios"}), 400

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "Usuário já existe"}), 400

    user = User(email=email, password=generate_password_hash(password))
    db.session.add(user)
    db.session.commit()

    return jsonify({"message": "Usuário criado com sucesso"}), 201


@app.route("/api/login", methods=["POST"])
def login():
    data = request.json or {}

    email = data.get("email")
    password = data.get("password")

    user = User.query.filter_by(email=email).first()

    if not user:
        return jsonify({"error": "Usuário não encontrado"}), 404

    if not check_password_hash(user.password, password):
        return jsonify({"error": "Senha incorreta"}), 401

    return jsonify({
        "message": "Login OK",
        "user_id": user.id
    }), 200


# ========================
# ROTAS CURSOS
# ========================

@app.route("/api/courses", methods=["GET"])
def get_courses():
    cursos = Course.query.all()
    return jsonify([
        {
            "id": c.id,
            "title": c.title,
            "description": c.description
        }
        for c in cursos
    ])

@app.route("/api/courses/<int:course_id>", methods=["GET"])
def get_course_detail(course_id):
    c = Course.query.get_or_404(course_id)
    lessons = Lesson.query.filter_by(course_id=course_id).all()

    return jsonify({
        "id": c.id,
        "title": c.title,
        "description": c.description,
        "lessons": [
            {
                "id": l.id,
                "title": l.title,
                "video_url": l.video_url
            }
            for l in lessons
        ]
    })


# ========================
# RUN
# ========================

if __name__ == "__main__":
    # Rode APENAS quando quiser resetar o banco:
    init_db()
    app.run(debug=True)
