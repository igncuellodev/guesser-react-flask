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
        with open("identidades2.json", "r", encoding="utf-8") as archivo_identidades:
                    identidades = json.load(archivo_identidades)

                    if salas[codigo.lower().strip()]["personajes"] == "Simpsons":
                         identidadesseleccionadas = identidades["Simpsons"]

                    elif salas[codigo.lower().strip()]["personajes"] == "JugadoresNBA":
                         identidadesseleccionadas = identidades["JugadoresNBA"]

                    for jugador in salas[codigo.lower().strip()]["jugadores"]:
                         identidad_random = random.choice(identidadesseleccionadas)
                         identidadesseleccionadas.remove(identidad_random)
                         jugador["identidad"] = identidad_random
            
        return salas[codigo.lower().strip()]
     



@app.get("/")
def inicio():
    return "La API se encuentra en /api/salas"
                 
@app.post("/api/salas")
def sala():
    data_del_form = request.get_json()
    nombre = data_del_form["nombre"]
    personajes = data_del_form["personajes"]
    print(personajes)
    sala = {
        "codigo": secrets.token_hex(2),
        "estado": "Espera",
        "anfitrion": nombre,
        "personajes": personajes,
        "ronda": 1,
        "emojis": [],
        "jugadores": [{"id":secrets.token_hex(1), "nombre": nombre, "identidad": "Por definir", "puntos": 0, "votacion_activa": False, "ya_pidio": False, "ya_voto": False, "votos": []}]
    }

    salas[sala["codigo"]] = sala


    return sala


@app.post("/api/salas/<codigo>/jugadores")
def agregar_jugador(codigo):
    if codigo.lower().strip() in salas:
            data_unirse = request.get_json()
            nombre = data_unirse["nombre"]
            salas[codigo.lower().strip()]["jugadores"].append({"id":secrets.token_hex(1), "nombre": nombre, "identidad": "Por definir", "puntos": 0, "votacion_activa": False, "ya_pidio": False,"ya_voto": False, "votos": []})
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
    data_seleccion = request.get_json()
    personajes = data_seleccion["personajes"]
    salas[codigo.lower().strip()]["personajes"] = personajes
    salas[codigo.lower().strip()]["estado"] = "Jugando"
    publicar_sala(codigo)
    return salas[codigo.lower().strip()]

@app.patch("/api/salas/<codigo>/ronda")
def AvanzarRonda(codigo):
    salas[codigo.lower().strip()]["ronda"] += 1
    Identidadesjugadores(codigo)
    salas[codigo.lower().strip()]["emojis"] = []

    for jugador in salas[codigo.lower().strip()]["jugadores"]:
      jugador["votacion_activa"] = False
      jugador["ya_pidio"] = False
      jugador["ya_voto"] = False
      jugador["votos"] = []
    
    publicar_sala(codigo)

    return salas[codigo.lower().strip()]



            


@app.patch("/api/salas/<codigo>/asignar-identidades")
def AsignarIdentidades(codigo):
     Identidadesjugadores(codigo)
     publicar_sala(codigo)

     return salas[codigo.lower().strip()]


@app.patch("/api/salas/<codigo>/<id>/asignar-identidad")
def AsignarIdentidadNuevoJugador(codigo, id):
     print("Asignando identidad al jugador:", id)
     with open("identidades2.json", "r", encoding="utf-8") as archivo_identidades:
          identidades = json.load(archivo_identidades)
          if salas[codigo.lower().strip()]["personajes"] == "Simpsons":
               identidadesseleccionadas = identidades["Simpsons"]

          elif salas[codigo.lower().strip()]["personajes"] == "JugadoresNBA":
               identidadesseleccionadas = identidades["JugadoresNBA"]
          sala_jugador = salas[codigo.lower().strip()]["jugadores"]

          for jugador in sala_jugador:
                if jugador["identidad"] in identidadesseleccionadas:
                   identidadesseleccionadas.remove(jugador["identidad"])

          identidad_random = random.choice(identidadesseleccionadas)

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


@socketio.on("sala:votar")
def votando():
     conexion = conexiones[request.sid]
     sala = salas[conexion["codigo"]]

     for jugador in sala["jugadores"]:
          if jugador["nombre"] == conexion["nombre"]:
               if jugador["ya_pidio"] == True:
                    return

               jugador["votacion_activa"] = True
               print(jugador["votacion_activa"])
               jugador["ya_pidio"] = True
               jugador["votos"] = []
               publicar_sala(conexion["codigo"])


@socketio.on("sala:aprobar")
def aprobando():
     conexion = conexiones[request.sid]
     sala = salas[conexion["codigo"]]
     for jugador in sala["jugadores"]:
          if jugador["votacion_activa"] == True:
               jugador["votos"].append(conexion["nombre"])
               print("Esta funcionando el voto")
               if len(jugador["votos"]) >= (len(sala["jugadores"]) // 2 ):
                    jugador["puntos"] += 1
                    AvanzarRonda(conexion["codigo"])
                    
               publicar_sala(conexion["codigo"])



@socketio.on("sala:cancelar")
def cancelar():
     conexion = conexiones[request.sid]
     sala = salas[conexion["codigo"]]
     for jugador in sala["jugadores"]:
          if jugador["votacion_activa"] == True:
               jugador["votacion_activa"] = False
               jugador["ya_pidio"] = False
               jugador["votos"] = []

               publicar_sala(conexion["codigo"])


@socketio.on("sala:emoji")
def enviar_emojis(emoji, idjugador):
     conexion = conexiones[request.sid]
     sala = salas[conexion["codigo"]]

     for jugador in sala["jugadores"]:
          if jugador["id"] == idjugador:
                 print(idjugador)
                 print(jugador["id"])
                 nombre = jugador["nombre"]


     envioemoji = {"id":secrets.token_hex(4) ,"emoji": emoji, "jugador": nombre}

     sala["emojis"].append(envioemoji)
     publicar_sala(conexion["codigo"])

     print(sala)


@socketio.on("sala:anfitrionchange")
def cambiar_anfitrion(id_nuevoanfitrion):
     conexion = conexiones[request.sid]
     sala = salas[conexion["codigo"]]

     for jugador in sala["jugadores"]:
          if jugador["id"] == id_nuevoanfitrion:
               sala["anfitrion"] = jugador["nombre"]

     publicar_sala(conexion["codigo"])


@socketio.on("sala:terminarpartida")
def terminar_partida():
     conexion = conexiones[request.sid]
     sala = salas[conexion["codigo"]]

     sala["estado"] = "final"
     publicar_sala(conexion["codigo"])


def publicar_sala(codigo):
    sala = salas.get(codigo)
    estado = {
        **sala
    }
    socketio.emit("sala:estado", estado, to=codigo)
    
     

    

if __name__ == "__main__":
    app.run(debug=True)













    