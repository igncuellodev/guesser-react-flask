from flask import Flask, request
from flask_cors import CORS
import secrets
import json
import random
from flask_socketio import (SocketIO, join_room)

app = Flask(__name__)


socketio = SocketIO(
 app, cors_allowed_origins="*",
 async_mode="threading"
)


CORS(app)


salas = {}

conexiones = {}

def Identidadesjugadores(codigo):
        with open("identidades.json", "r", encoding="utf-8") as archivo_identidades:
                    identidades = json.load(archivo_identidades)
                    for jugador in salas[codigo.lower().strip()]["jugadores"]:
                         identidad_random = random.choice(identidades)
                         identidades.remove(identidad_random)
                         jugador["identidad"] = identidad_random
            
        return salas[codigo.lower().strip()]
     



@app.get("/")
def inicio():
    return "La API se encuentra en /api/salas"

@app.post("/api/salas")
def sala():
    data_del_form = request.get_json()
    nombre = data_del_form["nombre"]
    sala = {
        "codigo": secrets.token_hex(2),
        "estado": "Espera",
        "anfitrion": nombre,
        "ronda": 1,
        "jugadores": [{"id":secrets.token_hex(1), "nombre": nombre, "identidad": "Por definir", "puntos": 0}]
    }

    salas[sala["codigo"]] = sala


    return sala


@app.post("/api/salas/<codigo>/jugadores")
def agregar_jugador(codigo):
    if codigo.lower().strip() in salas:
            data_unirse = request.get_json()
            nombre = data_unirse["nombre"]
            salas[codigo.lower().strip()]["jugadores"].append({"id":secrets.token_hex(1), "nombre": nombre, "identidad": "Por definir", "puntos": 0})
            return salas[codigo.lower().strip()], 200

    if codigo.lower() not in salas:
        print("Error")
        return {"Error":"No existe la sala con el códgo que introdujiste"}, 404


@app.get("/api/salas/<codigo>/jugadores")
def traer_jugadores(codigo):
     sala = salas.get(codigo.strip().lower())

     if sala == None:
          return{
               "error": "esa sala no existe"
          }
     return sala, 200

@app.patch("/api/salas/<codigo>")
def CambiarEstado(codigo):
    salas[codigo.lower().strip()]["estado"] = "Jugando"
    publicar_sala(codigo)
    return salas[codigo.lower().strip()]

@app.patch("/api/salas/<codigo>/ronda")
def AvanzarRonda(codigo):
    salas[codigo.lower().strip()]["ronda"] += 1
    publicar_sala(codigo)
    return Identidadesjugadores(codigo)


            


@app.patch("/api/salas/<codigo>/asignar-identidades")
def AsignarIdentidades(codigo):
     Identidadesjugadores(codigo)
     publicar_sala(codigo)


@app.patch("/api/salas/<codigo>/<id>/asignar-identidad")
def AsignarIdentidadNuevoJugador(codigo, id):
     print("Asignando identidad al jugador:", id)
     with open("identidades.json", "r", encoding="utf-8") as archivo_identidades:
          identidades = json.load(archivo_identidades)
          sala_jugador = salas[codigo.lower().strip()]["jugadores"]

          for jugador in sala_jugador:
                if jugador["identidad"] in identidades:
                   identidades.remove(jugador["identidad"])

          identidad_random = random.choice(identidades)

          print("Identidad asignada:", identidad_random)

    
                    

          for jugador in sala_jugador:
               if jugador["id"] == id:
                    jugador["identidad"] = identidad_random

     publicar_sala(codigo)
     return salas[codigo.lower().strip()]



@app.delete("/api/salas/<codigo>/<id>")
def Eliminar_jugador(codigo, id):
    lista_jugadores = salas[codigo]["jugadores"]

    for jugador in lista_jugadores:

        if jugador["id"] == id: 
            lista_jugadores.remove(jugador)
            publicar_sala(codigo)
    return salas[codigo.lower().strip()]


@socketio.on("sala:entrar")
def entrar_sala(data):
    
    codigo, nombre = data.get("codigo"), data.get("nombre")
    sala = salas.get(codigo)
    if not sala or not any(j["nombre"] == nombre for j in sala["jugadores"]):
     return {"ok": False, "message": "Jugador no encontrado"}
    conexiones[request.sid] = {"codigo": codigo, "nombre": nombre}
    join_room(codigo)
    publicar_sala(codigo)
    print("Socket funcionando")
    return {"ok": True}


def publicar_sala(codigo):
    sala = salas.get(codigo)
    estado = {
        **sala
    }
    socketio.emit("sala:estado", estado, to=codigo)
    
     

    

if __name__ == "__main__":
    socketio.run(app, debug=True)













    