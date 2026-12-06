from flask import Flask, request
from flask_cors import CORS
import secrets

app = Flask(__name__)

CORS(app)


salas = {}



@app.get("/")
def inicio():
    return "Puedes hacer un post a /api/salas"

@app.post("/api/salas")
def sala():
    data_del_form = request.get_json()
    nombre = data_del_form["nombre"]
    sala = {
        "codigo": secrets.token_hex(2),
        "estado": "Espera",
        "anfitrion": nombre,
        "jugadores": [nombre]
    }

    salas[sala["codigo"]] = sala

    imprimir_salas = salas.values()

    for sala in imprimir_salas:
        print(sala)


    return sala


@app.post("/api/salas/<codigo>/jugadores")
def agregar_jugador(codigo):
    
    codigotransformado = {"codigo":codigo}

    if codigo.lower() in salas:
            data_unirse = request.get_json()
            nombre = data_unirse["nombre"]
            salas[codigo.lower()]["jugadores"].append(nombre)
            print(salas)
            return codigotransformado

    if codigo.lower() not in salas:
        print("Error")
        return {"error": "No se puede"}




    

if __name__ == "__main__":
    app.run(debug=True)













    