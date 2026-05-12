# Pokelab - Landing con PokeAPI

Landing page simple hecha con **HTML, CSS y JavaScript**. La pagina se conecta a internet usando la API publica de PokeAPI para obtener datos reales de Pokemon y mostrarlos en pantalla.

## API utilizada

Este proyecto usa:

https://pokeapi.co/

La pagina consulta datos como:

- Nombre del Pokemon
- Imagen oficial
- Tipos
- Habilidades
- Altura y peso
- Experiencia base
- Estadisticas principales

## Tecnologias

- HTML
- CSS
- JavaScript
- Fetch API
- PokeAPI

## Como abrir el proyecto

Puedes abrir el archivo `index.html` directamente en el navegador.

Tambien puedes levantar un servidor local desde la carpeta del proyecto:

```bash
python -m http.server 8765
```

Luego abre:

```text
http://127.0.0.1:8765/index.html
```

## Como usarlo

1. Escribe el nombre o numero de un Pokemon.
2. Pulsa el boton **Buscar**.
3. La pagina consulta PokeAPI y muestra informacion real.
4. Tambien puedes pulsar **Aleatorio** para cargar un Pokemon al azar.

## Lo mas dificil

Lo mas dificil fue conectar la interfaz con datos que llegan desde internet de forma asincrona. La pagina necesita mostrar estados de carga y error para que el usuario entienda que esta pasando si la API tarda o no responde.

Otra parte importante fue transformar los datos tecnicos que devuelve PokeAPI en informacion clara y facil de leer dentro de la landing.

## Autor

Proyecto creado como practica de una landing page conectada a una API real.
