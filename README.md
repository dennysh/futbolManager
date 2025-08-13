# ⚽ Fútbol Manager - Gestión de Partidos

Una aplicación web moderna y responsive para la gestión completa de partidos de fútbol, equipos y jugadores.

## 🚀 Características

### ✨ Funcionalidades Principales
- **Autenticación de usuarios** con sistema de login seguro
- **Carrusel dinámico** con imágenes de fútbol que cambia cada 5 segundos
- **Gestión de partidos** con filtros por estado (próximos, recientes, todos)
- **Información detallada de equipos** con estadísticas completas
- **Perfiles de jugadores** con estadísticas individuales
- **Diseño responsive** que se adapta a móviles y tablets
- **Interfaz moderna** con animaciones y efectos visuales

### 🎨 Diseño y UX
- **Diseño moderno** con gradientes y efectos glassmorphism
- **Navegación intuitiva** entre secciones
- **Modales interactivos** para detalles de partidos y jugadores
- **Filtros dinámicos** para búsqueda rápida
- **Animaciones suaves** y transiciones elegantes

## 📋 Requisitos Previos

- **Node.js** (versión 14 o superior)
- **Navegador web moderno** (Chrome, Firefox, Safari, Edge)

## 🛠️ Instalación y Ejecución

### Opción 1: Ejecución Directa (Recomendada)
1. **Descarga o clona** el proyecto en tu computadora
2. **Abre una terminal** en la carpeta del proyecto
3. **Ejecuta** uno de estos comandos:

```bash
# Usando Python (si está instalado)
python -m http.server 8000

# Usando Node.js
npx http-server -p 8000

# Usando PHP (si está instalado)
php -S localhost:8000
```

4. **Abre tu navegador** y ve a `http://localhost:8000`

### Opción 2: Usando Live Server (VS Code)
1. **Instala la extensión** "Live Server" en VS Code
2. **Haz clic derecho** en `index.html`
3. **Selecciona** "Open with Live Server"

### Opción 3: Abrir Directamente
- **Haz doble clic** en `index.html` para abrirlo en tu navegador

## 🔐 Credenciales de Acceso

La aplicación incluye usuarios de ejemplo para probar el sistema de autenticación:

| Usuario | Contraseña | Rol |
|---------|------------|-----|
| `admin` | `admin123` | Administrador |
| `user` | `user123` | Usuario |

## 📱 Funcionalidades por Sección

### 🏠 Página de Inicio
- **Carrusel automático** con 3 imágenes que cambian cada 5 segundos
- **Partidos destacados** mostrando los próximos encuentros
- **Navegación rápida** a todas las secciones

### ⚽ Gestión de Partidos
- **Lista completa** de todos los partidos
- **Filtros por estado**: Todos, Próximos, Recientes
- **Información detallada**: fecha, hora, estadio, equipos
- **Modal de detalles** con alineaciones completas

### 🏆 Equipos
- **Tarjetas de equipo** con logos y colores personalizados
- **Estadísticas del equipo**: victorias, empates, derrotas
- **Diseño visual** atractivo con efectos hover

### 👥 Jugadores
- **Perfiles individuales** con avatares generados
- **Estadísticas completas**: goles, asistencias, tarjetas, faltas
- **Filtros por equipo y posición**
- **Modal detallado** con estadísticas de temporada

## 🎯 Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con Flexbox y Grid
- **JavaScript ES6+** - Funcionalidad interactiva
- **Font Awesome** - Iconografía
- **Google Fonts** - Tipografía Poppins

## 📁 Estructura del Proyecto

```
futbol-manager/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Lógica JavaScript
├── README.md           # Documentación
└── package.json        # Configuración del proyecto
```

## 🔧 Personalización

### Agregar Nuevos Equipos
Edita el array `teams` en `script.js`:

```javascript
{
    id: 7,
    name: 'Nuevo Equipo',
    shortName: 'NET',
    color: '#FF0000',
    logo: 'NET',
    stats: { wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0 }
}
```

### Agregar Nuevos Jugadores
Edita el array `players` en `script.js`:

```javascript
{
    id: 25,
    name: 'Nuevo Jugador',
    position: 'Delantero',
    number: 10,
    teamId: 7,
    stats: { goals: 0, assists: 0, yellowCards: 0, redCards: 0, fouls: 0 }
}
```

### Agregar Nuevos Partidos
Edita el array `matches` en `script.js`:

```javascript
{
    id: 7,
    homeTeamId: 1,
    awayTeamId: 2,
    date: '2024-03-01T20:00:00',
    stadium: 'Nuevo Estadio',
    status: 'upcoming',
    score: null
}
```

## 🌐 Compatibilidad

- **Navegadores modernos**: Chrome 80+, Firefox 75+, Safari 13+, Edge 80+
- **Dispositivos móviles**: iOS Safari, Chrome Mobile, Samsung Internet
- **Tablets**: iPad, Android tablets

## 🚀 Próximas Mejoras

- [ ] **Base de datos** para persistencia de datos
- [ ] **API REST** para gestión backend
- [ ] **Sistema de usuarios** con roles y permisos
- [ ] **Notificaciones en tiempo real**
- [ ] **Aplicación móvil** nativa
- [ ] **Estadísticas avanzadas** y gráficos
- [ ] **Sistema de comentarios** en partidos
- [ ] **Integración con APIs** de fútbol real

## 🤝 Contribuir

1. **Fork** el proyecto
2. **Crea** una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. **Push** a la rama (`git push origin feature/AmazingFeature`)
5. **Abre** un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Soporte

Si tienes alguna pregunta o problema:

1. **Revisa** la documentación
2. **Busca** en los issues existentes
3. **Crea** un nuevo issue con detalles del problema

---

**¡Disfruta gestionando tu fútbol! ⚽**
