# Higher or Lower: Anime

Juego web estilo _Higher or Lower_ donde tenés que adivinar qué anime tiene mejor puntaje.

## Tecnologías

- React
- Vite (JavaScript)

## Cómo correr el proyecto

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/laugarciaa/HigherLowerAnime.git
   cd HigherLowerAnime
   ```

2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Estructura del proyecto

```text
src/
├── components/   # Componentes reutilizables (AnimeCard, Leaderboard)
├── data/         # Datos de prueba (mockData.js)
├── services/     # Llamadas a la API (animeApi.js)
├── App.jsx       # Lógica principal del juego
└── main.jsx      # Punto de entrada
```

## Formato de datos de un anime

Tanto los mocks como la API devuelven objetos con esta estructura:

```js
{
  id: 1,
  title: 'Fullmetal Alchemist: Brotherhood',
  image: 'https://...',
  score: 9.1,
  year: 2009
}
```

## Flujo de trabajo (GitHub Flow)

1. Actualizar `main` antes de empezar:
   ```bash
   git checkout main
   git pull origin main
   ```
2. Crear una rama para tu ticket:
   ```bash
   git checkout -b feat/nombre-del-ticket
   ```
3. Subir tus cambios y abrir un **Pull Request** hacia `main`.
