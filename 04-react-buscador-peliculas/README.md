## Enunciado

Crea una aplicación para buscar películas

API a usar:

- https://www.omdbapi.com
- API_KEY: 4287ad07

Requerimientos:

- Necesita mostrar un input para buscar la película y un botón para buscar
- Lista las películas encontradas y muestra el título, año y poster.
- Que el formulario funcione
- Haz que las películas se muestren en un grid responsive.

Primera iteración:

- Evitar que se haga la misma búsqueda dos veces seguidas.
- Haz que la búsqueda se haga automáticamente al escribir.
- Evita que se haga la búsqueda continuamente al escribir (debounce)

Templates CSS
- water.css
- Bolt.css


NOTACIONES

* useRef = es un hook que te permite crear una referencia mutable que peersiste durante todo el ciclo de vida de tu componente,
es util para guardar cualquier valor que pueda mutar como un identificador, un elemento del DOM, como un contador, entre otros y que cada vez que cambia no vuelve a renderizar como lo hace useState

* los custom hooks se usan para extraer logica de los componentes

https://www.youtube.com/watch?v=GOEiMwDJ3lc
1:22:18