# Prueba Técnica para FácilGroup

Para esta prueba fue requerido implementar una interfaz con React y TypeScript para ver las tarjetas que un usuario posee, con un filtro para el listado y un formulario para poder modificar el alias de las mismas.

## Como Ejecutar

Para llevar a cabo la ejecución del programa, está dividido en dos partes, un backend dentro de la carpeta de mismo nombre y un frontend, dentro de cada uno es necesario primeramente colocar un archivo __.env__ dentro de cada carpeta para que pueda funcionar de manera adecuada, siendo los siguientes.

- Backend:
> PORT = 5000  
> ALLOWED_ORIGINS = http://localhost:5173

- Frontend:
> VITE_SERVER_URL=http://localhost:5000/api

Una vez configurados ambos entornos se procede a la instalación de sus paqueterías, en este caso trabaje con el manejador de paquetes npm:

> npm install

Esto debe ser repetido en ambas carpetas, pues aunque comparten repositorio son sistemas diferenciados.

Así mismo adjunte una [colección de Postman](./Coleccion%20Prueba%20FacilGroup.postman_collection.json) para probar la API del backend, la cuál está basada en un JSON que se sobreescribe cuando se realiza un cambio(PATCH, POST) y devuelve su contenido cuando se hace un GET.

El frontend contiene una suite de tests con __vitest__ y __testing-library__, si bien no tengo demasiada experiencia con pruebas de componentes de react, base las pruebas relacionadas al alias y errores en el componente unitario que ejecuta estos procesos antes del formulario de búsqueda, un Input simple, debido a que me resultó más sencillo para su prueba, las otras pruebas, para validar alias y los formatos de texto no son componentes así que me fue más sencillo implementarlos. Para ejecutar los tests debe ejecutarse:

> npm run test

Finalmente para ejecutar ambos sistemas debe ejecutarse el comando dev en cada carpeta, para acceder al frontend se debe ir al [localhost:5173](http://localhost:5173), puerto por defecto de vite:

> npm run dev

## Decisiones de diseño
El frontend está construido con Screaming Architecture, si bien estoy más habituado a trabajar con la organización básica de carpetas, basadas _components_, _pages_, _utils_, _hooks_, _stores_, _services_, etc. Está ya me ha causado algunos problemas, cuando mis proyectos han crecido y se han vuelto un poco inmanejables, así que esta arquitectura brinda una mejor modularización del contenido del proyecto, dividiendo en _features_, _routes_ y _common_, dónde:
- __features__: contiene cada objeto del sistema, en este caso las cards o tarjetas, con sus respectivos componentes, paginas, servicios, stores, utils, etc.
- __common__: contiene los elementos reutilizables a nivel general de la aplicación, en este caso los elementos de formularios y modales.
- __routes__: se encargará de generar los enrutados de la aplicación.

Sobre las tecnologías que incluí, son algunas con las que he trabajado comunmente y a las que estoy muy habituado, estás son:
- __axios__: para simplificar las peticiones al backend y evitar tener que construir los manejadores manualmente, reduciendo a solo manejar la salida que ya se encuentra normalizada.
- __suztand__: tomando la perspectiva de que un usuario puede navegar sobre diferentes rutas que requieran información similar, evitar realizar demasiadas peticiones al servidor que resulten redundantes o manejar estados globales de la aplicación me parece una gran alternativa.
- __react-router__: antes react-router-dom es una gran herramienta para construir SPA, pues permite configurar enrutadores de nuestros sitios de una manera muy amigable y mejorar mucho nuestras interfaces, a mi en lo personal me gusta que cuando se requiera mutar un objeto de una lista, en vez de recargar el sitio o llevarte a una nueva página, sea un modal el que te permita llevarlo a cabo y para esto es muy simple.
- __vitest__ y __testing-library__: vitest lo he usado para probar mis funciones y los diferentes resultados que devuelven así como los casos en que puede fallar, sin embargo es mi primera vez implementando las funcionalidades de testing de componentes de react lo cuál también me parece que lo vuelve más potente y flexible.

Usualmente me gusta mantener mis sistemas organizados, con este fin es que trabajo con los [contextos o estados globales](./frontend/src/features/cards/stores/card-store.ts) de suztand en una carpeta única para tener sus funciones siempre a la mano y evitar tener que repetir configuraciones o importarla desde lugares que no correspondería, por ejemplo importar desde el index un estado global no me parece correcto si lo usa un componente hijo del que lo exporta, es confuso y poco práctico, sin embargo teniendo un sitio dedicado a ello, evitamos importaciones circulares y desorganización en nuestro sistema. Lo mismo aplica para el resto de instancias, sean [servicios](./frontend/src/features/cards/services/card-service.ts) cuya función es hacer las llamadas a servidores internos o de terceros, en este caso la API de las tarjetas; [hooks](./frontend/src/features/cards/hooks/useSearch.tsx), que contienen estados, funciones que mutan estados y efectos reutilizables de react, que permiten y vuelven muy cómodo el trabajo cuándo es necesario reimplementarlos en diferentes sitios de la aplicación; y los componentes, que siempre son necesarios al trabajar con interfaces de React; Igualmente incluí una carpeta de models que contiene las interfaces empleadas para la información de la tarjeta, bajo [CardModel](./frontend/src/models/card.ts).

Para concluir con esta sección, mi entorno de trabajo es bastante clásico para los tiempos que corren, corro en un sistema de __Windows__ con __Node v22.12.0__, trabajo siempre con VisualStudioCode pues ya tengo instaladas mis extensiones de uso común para facilitar y eficientar mi flujo de trabajo, entre las cuales se encuentran __Git Graph__, __File & Folder Icons__, __Markdown Preview Plus__, etc.

## ¿Qué haría con más tiempo?

Definitivamente conectaría una base de datos y manejaría un sistema de usuarios con autenticación mediante JWT sea Baerer o por Cookies, implementaría una creación de tarjetas virtuales de larga o corta expiración como funciona por ejemplo con Nu y permitiría al usuario ver las transacciones realizadas con sus tarjetas, indicando cuáles fueron pagos, transferencias o retiros.