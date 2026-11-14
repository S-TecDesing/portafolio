from flask import Flask, request, jsonify, send_from_directory
import json
import os

app = Flask(__name__)

# Configuración
DB_FILE = 'database.json'

# Función para leer la base de datos
def load_db():
	if not os.path.exists(DB_FILE):
		return {}
	with open(DB_FILE, 'r', encoding='utf-8') as f:
		return json.load(f)

# Función para guardar en la base de datos
def save_db(data):
	with open(DB_FILE, 'w', encoding='utf-8') as f:
		json.dump(data, f, indent=4, ensure_ascii=False)

# 1. Ruta para servir la página principal (index.html)
@app.route('/')
def index():
	return send_from_directory('.', 'index.html')

# 2. Ruta para servir archivos estáticos (CSS, JS, Imagenes)
@app.route('/<path:path>')
def static_files(path):
	return send_from_directory('.', path)

# 3. API: Obtener datos (GET)
@app.route('/api/db', methods=['GET'])
def get_data():
	return jsonify(load_db())

# 4. API: Guardar datos (POST)
@app.route('/api/db', methods=['POST'])
def update_data():
	new_data = request.json
	save_db(new_data)
	return jsonify({"status": "success", "message": "Datos guardados"})

if __name__ == '__main__':
	print("Servidor corriendo en http://localhost:5000")
	app.run(debug=True, port=5000)