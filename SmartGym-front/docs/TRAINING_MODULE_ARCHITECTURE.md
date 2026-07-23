# SmartGym - Módulo Entrenamiento: Arquitectura Completa de Componentes

> Especificación técnica oficial para el equipo de desarrollo Senior.
> Versión: 1.0 | Fecha: Julio 2026

---

## Índice

1. [Resumen del Módulo](#1-resumen-del-módulo)
2. [Convenciones del Proyecto](#2-convenciones-del-proyecto)
3. [Dependencias y Componentes Reutilizados](#3-dependencias-y-componentes-reutilizados)
4. [Árbol de Carpetas](#4-árbol-de-carpetas)
5. [Definición de Tipos (training.ts)](#5-definición-de-tipos)
6. [Componentes Sección](#6-componentes-sección)
   - 6.1 TrainingStats
   - 6.2 RecentTrainingPlans
   - 6.3 UpcomingTraining
   - 6.4 TrainingCalendar
   - 6.5 ExerciseList
   - 6.6 InjuryNotifications
7. [Componentes Internos](#7-componentes-internos)
   - 7.1 TrainingPlanRow
   - 7.2 TrainingPlanCard
   - 7.3 RoutineCard
   - 7.4 ExercisePreview
   - 7.5 ExerciseItem
   - 7.6 TrainingStatusBadge
   - 7.7 TrainingActionMenu
   - 7.8 TrainingDetailsModal
   - 7.9 TrainingEmptyState
8. [Página Training.tsx](#8-página-trainingtsx)
9. [Diagrama de Composición](#9-diagrama-de-composición)

---

## 1. Resumen del Módulo

El módulo **Entrenamiento** gestiona el seguimiento del entrenamiento personalizado de un usuario. Permite visualizar planes de entrenamiento activos, rutinas, ejercicios, calendario de sesiones, estadísticas de seguimiento y notificaciones de lesiones.

**Alcance exclusivo**: Solo el módulo Entrenamiento. No se modifican Sidebar, Navbar, Footer, Dashboard, Layout ni componentes globales.

**Datos fuente**:
- `Tb_Plan_Entrenamiento`: Objetivo, nivel, origen (IA/Profesional), profesional responsable, profesional aprobador, fecha inicio, fecha fin, duración, estado, observaciones.
- `Tb_Rutina`: Nombre, día, grupo muscular, observaciones.

---

## 2. Convenciones del Proyecto

### Stack tecnológico
| Capa | Tecnología |
|------|-----------|
| Framework | React 19 + Vite 8 |
| Lenguaje | TypeScript ~6.0 |
| Routing | react-router-dom v7 |
| Estilos | CSS Modules (`.module.css` co-located) |
| Tokens | CSS Custom Properties (`theme.css`) |
| Iconos | lucide-react |
| Charts | chart.js + react-chartjs-2 |

### Convenciones de código
- **Export**: `export default function ComponentName()` — nunca arrow functions ni class components.
- **Props**: Interface `ComponentProps` definida al inicio del archivo, deestructurada con defaults.
- **Imports de tipo**: Siempre `import type { ... }` (requerido por `verbatimModuleSyntax`).
- **Clases CSS**: Composición vía template literals `` `${styles.base} ${styles[variant]}` ``.
- **Barrel exports**: Cada carpeta de feature tiene `index.ts` re-exportando todos los componentes.
- **Nomenclatura**: PascalCase para componentes/archivos `.tsx`, camelCase para tipos/`hooks`.
- **Sin enums**: Prohibidos por `erasableSyntaxOnly`. Usar uniones de string literals.
- **Sin memo**: No se usa `React.memo` ni `forwardRef` en el proyecto actual.
- **Mock data**: Definida en el componente de página o en un archivo de datos co-located.
- **Estado**: `useState` local + `useMemo` para derivaciones. Sin store global.

### Design Tokens disponibles (`theme.css`)
```css
/* Colores */
--color-primary / --color-primary-hover / --color-primary-active / --color-primary-soft
--color-bg / --color-bg-surface / --color-bg-surface-secondary / --color-bg-surface-hover
--color-text-primary / --color-text-secondary / --color-text-tertiary / --color-text-disabled
--color-success / --color-warning / --color-error / --color-info
--color-border

/* Radios */
--radius-sm (8px) / --radius-md (12px) / --radius-lg (16px) / --radius-xl (20px) / --radius-2xl (24px) / --radius-3xl (32px)

/* Layout */
--sidebar-width (240px)
```

### Componentes UI reutilizables existentes (`src/components/ui/`)
| Componente | Props clave |
|-----------|------------|
| `Button` | variant: primary/secondary/ghost/danger, size: sm/md/lg, icon, loading, fullWidth |
| `Card` | variant: default/highlighted/flat, padding: sm/md/lg, header, footer, onClick |
| `Badge` | variant: success/warning/error/info/neutral/primary, size: sm/md, dot |
| `Modal` | isOpen, onClose, title, size: sm/md/lg, footer |
| `Avatar` | src, name, size: xs/sm/md/lg |
| `Tooltip` | content, position: top/bottom/left/right |
| `EmptyState` | icon, title, description, actionLabel, onAction |
| `Tabs` | tabs: Tab[], activeTab, onChange |
| `SearchBar` | value, onChange (debounced) |
| `Select` | label, options |
| `Table` | columns, data |

---

## 3. Dependencias y Componentes Reutilizados

### Componentes UI reutilizados en este módulo
| Componente UI | Dónde se usa |
|--------------|-------------|
| `Card` | TrainingStats (cada stat card), TrainingPlanRow, RecentTrainingPlans (panel wrapper), UpcomingTraining (panel wrapper), TrainingCalendar (panel wrapper), ExerciseList (panel wrapper), InjuryNotifications (panel wrapper), TrainingPlanCard |
| `Badge` | TrainingStatusBadge (renderiza el badge), ExerciseItem (badge de grupo muscular) |
| `Button` | RecentTrainingPlans ("Ver todas"), UpcomingTraining ("Ver sesión completa"), TrainingCalendar ("Ver calendario completo"), TrainingDetailsModal (footer), TrainingEmptyState ("Crear Plan"), InjuryNotifications ("Gestionar lesiones") |
| `Modal` | TrainingDetailsModal (wrapper) |
| `Avatar` | TrainingPlanRow (foto del usuario), UpcomingTraining (foto del usuario) |
| `Tooltip` | ExercisePreview (tooltip en miniatura), TrainingStats (tooltip en stat cards) |
| `EmptyState` | TrainingEmptyState (wrapper) |

### Íconos de lucide-react utilizados
`Dumbbell`, `Users`, `CalendarCheck`, `AlertTriangle`, `TrendingUp`, `Clock`, `MapPin`, `MoreVertical`, `Eye`, `Pencil`, `Copy`, `Trash2`, `ChevronRight`, `ArrowRight`, `Activity`, `Shield`, `Brain`, `UserCheck`, `Calendar`, `Flame`, `Zap`, `Heart`, `Image`, `Play`, `FileText`, `Plus`, `ImageOff`

---

## 4. Árbol de Carpetas

```
src/
├── types/
│   └── training.ts                          # Todas las interfaces y tipos del módulo
│
├── components/
│   └── training/                            # Feature folder del módulo
│       ├── index.ts                         # Barrel exports de todos los componentes
│       │
│       ├── stats/
│       │   ├── TrainingStats.tsx            # Sección 1: Fila de tarjetas estadísticas
│       │   └── TrainingStats.module.css
│       │
│       ├── plans/
│       │   ├── RecentTrainingPlans.tsx      # Sección 2: Panel izquierdo de rutinas recientes
│       │   ├── RecentTrainingPlans.module.css
│       │   ├── TrainingPlanRow.tsx          # Fila individual de un plan en la lista
│       │   ├── TrainingPlanRow.module.css
│       │   ├── TrainingPlanCard.tsx         # Tarjeta detallada de un plan
│       │   └── TrainingPlanCard.module.css
│       │
│       ├── upcoming/
│       │   ├── UpcomingTraining.tsx         # Sección 3: Panel derecha superior
│       │   └── UpcomingTraining.module.css
│       │
│       ├── calendar/
│       │   ├── TrainingCalendar.tsx         # Sección 4: Calendario inferior izquierdo
│       │   └── TrainingCalendar.module.css
│       │
│       ├── exercises/
│       │   ├── ExerciseList.tsx             # Sección 5: Panel inferior central
│       │   ├── ExerciseList.module.css
│       │   ├── ExercisePreview.tsx          # Miniatura de ejercicio (lista horizontal)
│       │   ├── ExercisePreview.module.css
│       │   ├── ExerciseItem.tsx             # Fila completa de ejercicio (lista vertical)
│       │   └── ExerciseItem.module.css
│       │
│       ├── injuries/
│       │   ├── InjuryNotifications.tsx      # Sección 6: Panel inferior derecho
│       │   └── InjuryNotifications.module.css
│       │
│       ├── shared/
│       │   ├── TrainingStatusBadge.tsx      # Badge de estado reutilizable
│       │   ├── TrainingActionMenu.tsx       # Dropdown de acciones reutilizable
│       │   ├── TrainingActionMenu.module.css
│       │   ├── RoutineCard.tsx              # Tarjeta de rutina
│       │   └── RoutineCard.module.css
│       │
│       └── modals/
│           ├── TrainingDetailsModal.tsx     # Modal de detalles completos del plan
│           ├── TrainingDetailsModal.module.css
│           ├── TrainingEmptyState.tsx       # Empty state del módulo
│           └── TrainingEmptyState.module.css
│
├── pages/
│   ├── Training.tsx                         # Página principal del módulo
│   └── Training.module.css                  # Layout grid de la página
│
└── (App.tsx modificado: ruta /training bajo ProtectedRoute + Layout)
```

### Justificación de la estructura

- **`stats/`**: Componente aislado porque es una sección visual independiente con su propio layout grid.
- **`plans/`**: Contiene la sección grande de la izquierda + sus componentes internos (row, card). Es el componente más complejo del módulo.
- **`upcoming/`**: Sección independiente con layout vertical + lista horizontal de ejercicios.
- **`calendar/`**: Componente con lógica de calendario propio, independiente de librerías externas.
- **`exercises/`**: Contiene dos variantes de visualización de ejercicio (Preview horizontal, Item vertical).
- **`injuries/`**: Sección independiente con lista de notificaciones.
- **`shared/`**: Componentes reutilizables dentro del módulo (badges, menús, cards de rutina).
- **`modals/`**: Modales y empty states que pueden invocarse desde cualquier parte del módulo.

---

## 5. Definición de Tipos

**Archivo**: `src/types/training.ts`

```typescript
// ─── Estados del Plan ───
export type TrainingPlanStatus = "activo" | "suspendido" | "finalizado" | "pendiente"

// ─── Nivel del Plan ───
export type TrainingLevel = "principiante" | "intermedio" | "avanzado"

// ─── Origen del Plan ───
export type TrainingOrigin = "ia" | "profesional"

// ─── Objetivo del Plan ───
export type TrainingGoal = "fuerza" | "resistencia" | "perdida_peso" | "tonificacion" | "flexibilidad" | "rehabilitacion"

// ─── Estado de Sesión ───
export type SessionStatus = "completado" | "pendiente" | "proximo"

// ─── Grupo Muscular ───
export type MuscleGroup = "pecho" | "espalda" | "piernas" | "hombros" | "brazos" | "abdomen" | "gluteos" | "full_body" | "cardio"

// ─── Opciones del Menú de Acciones ───
export type TrainingAction = "ver" | "editar" | "duplicar" | "eliminar"

// ─── Día de la Semana ───
export type WeekDay = "lunes" | "martes" | "miercoles" | "jueves" | "viernes" | "sabado" | "domingo"

// ─── Profesional ───
export interface TrainingProfessional {
  id: string
  nombre: string
  avatar?: string
  especialidad?: string
}

// ─── Plan de Entrenamiento (Tb_Plan_Entrenamiento) ───
export interface TrainingPlan {
  id: string
  nombre: string
  objetivo: TrainingGoal
  nivel: TrainingLevel
  origen: TrainingOrigin
  profesionalResponsable: TrainingProfessional
  profesionalAprobador?: TrainingProfessional
  fechaInicio: string
  fechaFin: string
  duracion: number           // en semanas
  estado: TrainingPlanStatus
  observaciones?: string
  usuario: {
    id: string
    nombre: string
    avatar?: string
  }
  rutinas: Routine[]
}

// ─── Rutina (Tb_Rutina) ───
export interface Routine {
  id: string
  nombre: string
  dia: WeekDay
  grupoMuscular: MuscleGroup
  observaciones?: string
  ejercicios: Exercise[]
}

// ─── Ejercicio ───
export interface Exercise {
  id: string
  nombre: string
  imagenUrl?: string
  series: number
  repeticiones: string        // "12" o "8-12" o "al fallo"
  grupoMuscular: MuscleGroup
}

// ─── Sesión Próxima ───
export interface UpcomingSession {
  id: string
  usuario: {
    nombre: string
    avatar?: string
  }
  nombreEntrenamiento: string
  duracion: number            // en minutos
  grupoMuscular: MuscleGroup
  ubicacion: string
  hora: string
  ejercicios: Exercise[]
}

// ─── Día del Calendario ───
export interface CalendarDay {
  fecha: string               // "YYYY-MM-DD"
  diaSemana: string           // "Lu", "Ma", etc.
  numero: number              // 1-31
  tieneEntrenamiento: boolean
  esSeleccionado: boolean
}

// ─── Entrenamiento del Calendario ───
export interface CalendarTraining {
  id: string
  hora: string
  nombre: string
  duracion: number
  estado: SessionStatus
}

// ─── Notificación de Lesión ───
export interface InjuryNotification {
  id: string
  usuarioNombre: string
  usuarioAvatar?: string
  descripcion: string
  fecha: string
  severidad: "leve" | "moderada" | "grave"
}

// ─── Datos de Stats ───
export interface TrainingStatsData {
  rutinasActivas: number
  rutinasActivasTrend?: string
  clientesEnSeguimiento: number
  clientesNuevos?: string
  sesionesProgramadas: number
  sesionesLabel?: string
  clientesConLesiones: number
  requierenAtencion?: string
  cumplimientoPromedio: number
  cumplimientoLabel?: string
}
```

---

## 6. Componentes Sección

---

### 6.1 TrainingStats

#### 1. Objetivo
Mostrar un resumen cuantitativo rápido del estado actual del módulo de entrenamiento mediante tarjetas estadísticas de alto impacto visual.

#### 2. Responsabilidad
Renderizar una fila de tarjetas con indicadores clave: rutinas activas, clientes en seguimiento, sesiones programadas, clientes con lesiones y cumplimiento promedio. Cada tarjeta es autónoma y reutiliza `Card`.

#### 3. Qué problema resuelve
Proporciona al usuario una vista panorámica instantánea del estado del entrenamiento sin necesidad de navegar a subsecciones. Responde a la pregunta "¿cómo va todo?" en menos de 2 segundos.

#### 4. Ubicación dentro de la interfaz
Parte superior de la página Training, justo debajo del header (título + subtítulo). Se extiende el 100% del ancho del contenido principal.

#### 5. Diseño visual detallado

**Distribución**:
- Grid CSS `grid-template-columns: repeat(5, 1fr)` en desktop.
- `repeat(3, 1fr)` en tablet (≤1200px).
- `repeat(2, 1fr)` en mobile (≤768px).
- `1fr` en mobile pequeño (≤480px).

**Tarjeta individual (StatCard interno)**:
- Componente wrapper que NO es un archivo separado, se renderiza internamente dentro de `TrainingStats` como un componente de función local `StatItem`.
- Layout: flex row, align-items center, gap 14px.
- Padding: 18px 20px.
- Background: `var(--color-bg-surface)`.
- Border: `1px solid var(--color-border)`.
- Border radius: `var(--radius-md)`.
- Altura: 100% (se adapta al grid).
- Transición: `box-shadow 0.2s`.

**Icono**:
- Contenedor: 44x44px, border-radius `var(--radius-md)`, flex center.
- Color de fondo: Variable semántica + opacidad 18% (ej: `var(--color-primary)` con `background: <color>18`).
- Icono: lucide-react, size 20.

**Valor grande**:
- Font-size: 22px, font-weight: 700, line-height 1.2.
- Color: `var(--color-text-primary)`.

**Título (label)**:
- Font-size: 12px, color: `var(--color-text-tertiary)`, margin-top 2px, line-height 1.3.

**Indicador de crecimiento (trend)**:
- Debajo del label.
- Font-size: 11px, font-weight: 500.
- Color `var(--color-success)` para positivo, `var(--color-error)` para negativo.
- Prefijo visual: `↑` o `↓` antes del texto.

**Hover**:
- `box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06)`.

**Responsive**:
- ≤1200px: 3 columnas.
- ≤768px: 2 columnas.
- ≤480px: 1 columna, valor font-size 20px, padding 14px 16px.

**Dark mode**: Automático vía CSS custom properties.

**Animación de entrada**: Fade-in suave con `animation: fadeIn 0.3s ease-out` progresivo por tarjeta (delay incremental de 50ms).

#### 6. Props
```typescript
interface TrainingStatsProps {
  stats: TrainingStatsData
  className?: string
}
```

#### 7. Eventos
- Ninguno. Componente puramente presentacional.

#### 8. Estado interno
- Ninguno. Stateless.

#### 9. Interfaces TypeScript
- `TrainingStatsProps` (arriba).
- Interface interna no exportada `StatItemProps` para el sub-componente local:
```typescript
interface StatItemProps {
  icon: LucideIcon
  value: string | number
  label: string
  color: string
  trend?: string
  tooltip?: string
}
```

#### 10. Componentes reutilizados
- `Card` (de `../ui`) — NO se usa Card internamente, el stat card es un div custom con los mismos estilos que Card para mantener consistencia visual pero sin el wrapper de Card (ya que StatCard no necesita header/footer). **Corrección**: Se renderiza como `<div>` con estilos CSS idénticos a Card variant="default" padding="md".
- `Tooltip` (de `../ui`) — Se envuelve cada stat card con Tooltip si la prop `tooltip` del stat está definida.

#### 11. Componentes hijos
- `StatItem` — Componente de función local (no exportado) renderizado 5 veces.

#### 12. Casos de uso
- Dashboard principal de entrenamiento.
- Panel de administración para profesionales.
- Vista resumen para el usuario.

#### 13. Variantes
- **Con trend**: Muestra indicador de crecimiento (↑ +2 esta semana).
- **Sin trend**: Solo valor + label.
- **Con tooltip**: Envuelve toda la tarjeta en Tooltip con información adicional.
- **Valor porcentual**: El valor termina en "%" (cumplimiento promedio).

#### 14. Cuándo renderizarlo
- Siempre, en la parte superior de la página Training.
- Si `stats` tiene todos los valores en 0, se muestra igualmente (no hay empty state para stats).

#### 15. Accesibilidad
- Cada stat card: `role="article"` con `aria-label` descriptivo (ej: "Rutinas activas: 12").
- Valor numérico: `aria-live="polite"` para lectores de pantalla.
- Tooltip: Accesible vía `aria-describedby`.

#### 16. Posibles mejoras futuras
- Animación de conteo (count-up animation) al cargar.
- Click en tarjeta para filtrar la vista de abajo.
- Selector de rango de fechas (7 días, 30 días, 90 días).
- Gráfico sparkline mini dentro de cada tarjeta.
- Comparación con período anterior.

#### 17. Dependencias
- `lucide-react` para íconos.
- `Card` y `Tooltip` de `../ui`.
- Interface `TrainingStatsData` de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `Training.tsx` (página).
- Hermanos: Se renderiza antes de `RecentTrainingPlans`, `UpcomingTraining`, etc.
- Sus datos (`TrainingStatsData`) provienen del mock data en la página o de una API futura.

---

### 6.2 RecentTrainingPlans

#### 1. Objetivo
Mostrar una lista de los planes de entrenamiento más recientes con información resumida de cada uno, permitiendo al usuario navegar rápidamente entre ellos.

#### 2. Responsabilidad
Renderizar un panel con título, botón "Ver todas", lista scrollable de `TrainingPlanRow`, y botón inferior "Ver todas las rutinas". Gestionar el estado de apertura del menú de acciones por fila.

#### 3. Qué problema resuelve
Centraliza la visualización rápida de los últimos planes sin necesidad de abrir cada uno. Reduce la fricción de navegación mostrando lo más relevante de forma compacta.

#### 4. Ubicación dentro de la interfaz
Panel grande de la izquierda, debajo de `TrainingStats`. Ocupa aproximadamente 60% del ancho en layout de 2 columnas con `UpcomingTraining`.

#### 5. Diseño visual detallado

**Panel wrapper**:
- Background: `var(--color-bg-surface)`.
- Border: `1px solid var(--color-border)`.
- Border radius: `var(--radius-lg)`.
- Padding: 20px.
- Altura: Altura fija recomendada de 480px con scroll interno en la lista.

**Header del panel**:
- Layout: flex row, justify space-between, align center.
- Título: "Planes Recientes", font-size 16px, font-weight 600, color `var(--color-text-primary)`.
- Botón "Ver todas": Button variant="ghost", size="sm".

**Lista de filas**:
- Layout: flex column, gap 8px.
- Overflow: `auto` con `max-height` para scroll.
- Scrollbar: Estilizada con `::-webkit-scrollbar` width 4px, track transparent, thumb `var(--color-border)`.
- Cada fila es un `TrainingPlanRow`.

**Botón inferior**:
- Button variant="secondary", fullWidth.
- Texto: "Ver todas las rutinas".
- Icono: `ArrowRight` size 16.
- Posicionado fuera del scroll, al final del panel con margin-top 12px.

**Hover en panel**: Ninguno (no es clickable).

**Responsive**:
- ≤1024px: Ocupa 100% del ancho (se apila con UpcomingTraining).
- ≤768px: Padding reduce a 16px.

**Dark mode**: Automático vía tokens.

**Empty state**: Si no hay planes, renderizar `TrainingEmptyState`.

#### 6. Props
```typescript
interface RecentTrainingPlansProps {
  plans: TrainingPlan[]
  onViewAll: () => void
  onViewPlan: (id: string) => void
  onAction: (id: string, action: TrainingAction) => void
  className?: string
}
```

#### 7. Eventos
- `onViewAll`: Disparado al hacer click en "Ver todas" o "Ver todas las rutinas".
- `onViewPlan`: Disparado al hacer click en una fila o en "Ver" del menú de acciones.
- `onAction`: Disparado al seleccionar una opción del `TrainingActionMenu` de cualquier fila.

#### 8. Estado interno
- `openMenuId: string | null` — ID de la fila cuyo menú de acciones está abierto. Se cierra al hacer click fuera (manejado por el propio `TrainingActionMenu` vía `useRef` + mousedown listener).

#### 9. Interfaces TypeScript
```typescript
interface RecentTrainingPlansProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Button` de `../ui`.
- `Card` de `../ui` — No se usa explícitamente; el panel wrapper es un div con estilos de Card.

#### 11. Componentes hijos
- `TrainingPlanRow` — Uno por cada plan en el array.

#### 12. Casos de uso
- Profesional revisando planes de sus clientes.
- Usuario viendo sus propios planes activos y pasados.

#### 13. Variantes
- **Con datos**: Lista de filas.
- **Sin datos**: Renderiza `TrainingEmptyState`.
- **Carga**: Muestra un skeleton loader (3 filas con shimmer).

#### 14. Cuándo renderizarlo
- Siempre visible en el layout principal de la página Training.
- Se oculta en mobile si se implementa un toggle de secciones.

#### 15. Accesibilidad
- Panel: `role="region"` con `aria-label="Planes de entrenamiento recientes"`.
- Lista: `role="list"`.
- Cada fila: `role="listitem"`.
- Botón "Ver todas": `aria-label="Ver todos los planes de entrenamiento"`.

#### 16. Posibles mejoras futuras
- Infinite scroll en lugar de scroll fijo.
- Drag & drop para reordenar planes.
- Filtrado rápido por estado (activos, suspendidos, etc.).
- Pull-to-refresh en mobile.

#### 17. Dependencias
- `TrainingPlanRow` de `../plans/TrainingPlanRow`.
- `TrainingEmptyState` de `../modals/TrainingEmptyState`.
- Interfaces de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `Training.tsx`.
- Hermano: `UpcomingTraining` (al lado derecho).
- Hijos: `TrainingPlanRow` → `TrainingStatusBadge`, `TrainingActionMenu`, `Avatar`.

---

### 6.3 UpcomingTraining

#### 1. Objetivo
Mostrar la próxima sesión de entrenamiento programada con todos los detalles relevantes y una preview de los ejercicios.

#### 2. Responsabilidad
Renderizar un panel con la información de la próxima sesión: foto del usuario, nombre, entrenamiento, duración, grupo muscular, ubicación, hora, lista horizontal de ejercicios y botón "Ver sesión completa".

#### 3. Qué problema resuelve
Responde a la pregunta inmediata del usuario: "¿Cuál es mi próxima sesión y qué debo esperar?". Elimina la necesidad de buscar en el calendario o en listas largas.

#### 4. Ubicación dentro de la interfaz
Panel derecho superior, al lado de `RecentTrainingPlans`. Ocupa aproximadamente 40% del ancho en layout de 2 columnas.

#### 5. Diseño visual detallado

**Panel wrapper**:
- Background: `var(--color-bg-surface)`.
- Border: `1px solid var(--color-border)`.
- Border radius: `var(--radius-lg)`.
- Padding: 20px.

**Header con foto**:
- Layout: flex row, align center, gap 14px.
- Avatar del usuario: size "lg" (48x48px).
- Al lado: nombre del usuario (font-size 16px, font-weight 600) y nombre del entrenamiento (font-size 13px, color `var(--color-text-secondary)`).

**Detalles de la sesión**:
- Layout: flex column, gap 10px, margin-top 16px.
- Cada detalle: flex row, align center, gap 8px.
- Ícono: lucide-react size 16, color `var(--color-text-tertiary)`.
- Valor: font-size 13px, color `var(--color-text-secondary)`.
- Detalles mostrados:
  - `Clock` + duración (ej: "45 min")
  - `Dumbbell` + grupo muscular (ej: "Pecho y Tríceps")
  - `MapPin` + ubicación (ej: "Sala Principal")
  - `Calendar` + hora (ej: "08:00 AM")

**Lista horizontal de ejercicios**:
- Título: "Ejercicios", font-size 13px, font-weight 600, margin-top 16px, margin-bottom 8px.
- Layout: flex row, gap 10px, overflow-x auto.
- Cada ejercicio: un componente `ExercisePreview`.
- Scroll horizontal en mobile con snap points.

**Botón "Ver sesión completa"**:
- Button variant="primary", fullWidth.
- Icono: `ArrowRight` size 16.
- Margin-top: 16px.
- Texto: "Ver sesión completa".

**Empty state**: Si no hay sesión próxima, mostrar un mensaje "No hay sesiones programadas" con icono de calendario y un botón "Ver calendario".

**Responsive**:
- ≤1024px: 100% width (se apila debajo de RecentTrainingPlans).
- ≤768px: Padding 16px.
- Lista de ejercicios: scroll horizontal siempre.

**Dark mode**: Automático vía tokens.

#### 6. Props
```typescript
interface UpcomingTrainingProps {
  session: UpcomingSession | null
  onViewFullSession: () => void
  className?: string
}
```

#### 7. Eventos
- `onViewFullSession`: Disparado al hacer click en "Ver sesión completa".

#### 8. Estado interno
- Ninguno. Stateless.

#### 9. Interfaces TypeScript
```typescript
interface UpcomingTrainingProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Avatar` de `../ui` — Para la foto del usuario.
- `Button` de `../ui` — Para el botón de acción.

#### 11. Componentes hijos
- `ExercisePreview` — Uno por cada ejercicio en la sesión.

#### 12. Casos de uso
- Vista rápida antes de ir al gimnasio.
- Profesional revisando la agenda del día.

#### 13. Variantes
- **Con sesión**: Muestra toda la información.
- **Sin sesión** (`session === null`): Muestra empty state interno inline (no usa `TrainingEmptyState` porque es un empty específico de esta sección).

#### 14. Cuándo renderizarlo
- Siempre visible en el layout principal.
- Si `session` es null, se renderiza el empty state inline.

#### 15. Accesibilidad
- Panel: `role="region"` con `aria-label="Próxima sesión de entrenamiento"`.
- Lista de ejercicios: `role="list"`.
- Botón: `aria-label="Ver sesión completa de [nombre del entrenamiento]"`.

#### 16. Posibles mejoras futuras
- Countdown hasta la hora de la sesión.
- Botón "Marcar como completada".
- Share session details.
- Integración con calendario del sistema.

#### 17. Dependencias
- `ExercisePreview` de `../exercises/ExercisePreview`.
- Interfaces de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `Training.tsx`.
- Hermano: `RecentTrainingPlans` (a la izquierda).
- Hijos: `ExercisePreview`.

---

### 6.4 TrainingCalendar

#### 1. Objetivo
Representar visualmente los días de entrenamiento del usuario en un formato de calendario horizontal semanal, mostrando los entrenamientos programados para el día seleccionado.

#### 2. Responsabilidad
Renderizar un calendario horizontal con los días de la semana, un indicador del día seleccionado, y debajo la lista de entrenamientos del día seleccionado con su estado (completado, pendiente, próximo).

#### 3. Qué problema resuelve
Da una visión temporal de la rutina de entrenamiento, permitiendo al usuario planificar su semana y ver qué entrenamientos faltan por completar.

#### 4. Ubicación dentro de la interfaz
Panel inferior izquierdo, debajo de `RecentTrainingPlans`.

#### 5. Diseño visual detallado

**Panel wrapper**:
- Background: `var(--color-bg-surface)`.
- Border: `1px solid var(--color-border)`.
- Border radius: `var(--radius-lg)`.
- Padding: 20px.

**Header del panel**:
- Título: "Calendario", font-size 16px, font-weight 600.

**Calendario horizontal**:
- Layout: flex row, justify space-between.
- 7 columnas (Lu, Ma, Mi, Ju, Vi, Sa, Do).
- Cada columna:
  - Label del día: font-size 11px, font-weight 500, color `var(--color-text-tertiary)`, text-transform uppercase.
  - Número del día: font-size 18px, font-weight 600, color `var(--color-text-primary)`.
  - Padding: 10px 0.
  - Border-radius: `var(--radius-md)`.
  - Cursor: pointer.
  - Transición: background 0.2s, color 0.2s.

**Día seleccionado**:
- Background: `var(--color-primary)`.
- Color del número: `#FFFFFF`.
- Color del label: `rgba(255,255,255,0.8)`.

**Día con entrenamiento (no seleccionado)**:
- Un dot indicator debajo del número: 6x6px, border-radius 50%, background `var(--color-primary)`.

**Día sin entrenamiento**:
- Sin dot indicator.
- Número con color `var(--color-text-disabled)`.

**Hover en día**:
- Background: `var(--color-bg-surface-hover)`.

**Separador**:
- Línea horizontal: 1px solid `var(--color-border)`, margin 16px 0.

**Lista de entrenamientos del día**:
- Layout: flex column, gap 10px.
- Cada entrenamiento:
  - Layout: flex row, align center, gap 12px.
  - Hora: font-size 13px, font-weight 600, color `var(--color-primary)`, min-width 60px.
  - Info: flex column.
    - Nombre: font-size 14px, font-weight 500, color `var(--color-text-primary)`.
    - Duración: font-size 12px, color `var(--color-text-tertiary)`.
  - Badge de estado: `TrainingStatusBadge` con la variante correspondiente.

**Estados de sesión en el calendario**:
- Completado: Badge variant="success", label "Completado".
- Pendiente: Badge variant="warning", label "Pendiente".
- Próximo: Badge variant="info", label "Próximo".

**Botón "Ver calendario completo"**:
- Button variant="secondary", fullWidth.
- Icono: `Calendar` size 16.
- Margin-top: 16px.

**Empty state del día**:
- Si el día seleccionado no tiene entrenamientos:
  - Texto: "Sin entrenamientos programados", font-size 13px, color `var(--color-text-tertiary)`.
  - Centrado vertical y horizontalmente.

**Responsive**:
- ≤768px: Calendario con scroll horizontal, cada día min-width 60px.
- ≤480px: Calendario muestra 5 días visibles con scroll.

**Dark mode**: Automático vía tokens.

#### 6. Props
```typescript
interface TrainingCalendarProps {
  days: CalendarDay[]
  trainings: CalendarTraining[]
  selectedDate: string
  onSelectDate: (date: string) => void
  onViewFullCalendar: () => void
  className?: string
}
```

#### 7. Eventos
- `onSelectDate`: Disparado al hacer click en un día del calendario. Recibe la fecha en formato "YYYY-MM-DD".
- `onViewFullCalendar`: Disparado al hacer click en "Ver calendario completo".

#### 8. Estado interno
- Ninguno. El estado de selección se eleva al padre vía `selectedDate` + `onSelectDate`.

#### 9. Interfaces TypeScript
```typescript
interface TrainingCalendarProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Button` de `../ui`.
- `TrainingStatusBadge` de `../shared/TrainingStatusBadge` — Para el estado de cada entrenamiento.

#### 11. Componentes hijos
- `TrainingStatusBadge` — Para cada entrenamiento del día.

#### 12. Casos de uso
- Planificación semanal del usuario.
- Revisión de cumplimiento de rutina.

#### 13. Variantes
- **Con datos**: Calendario con entrenamientos.
- **Sin entrenamientos en el día**: Mensaje vacío inline.
- **Sin datos globales**: Calendario vacío (días sin dots).

#### 14. Cuándo renderizarlo
- Siempre visible en el layout de 3 columnas inferior.
- Se renderiza con los días de la semana actual (Lunes a Domingo).

#### 15. Accesibilidad
- Calendario: `role="grid"` con `aria-label="Calendario de entrenamiento"`.
- Cada día: `role="gridcell"`, `aria-label="[día] [número] [con entrenamiento/sin entrenamiento]"`.
- Día seleccionado: `aria-selected="true"`.
- Navegación por teclado: `tabIndex={0}` en cada día, Enter/Space para seleccionar.

#### 16. Posibles mejoras futuras
- Navegación entre semanas (flechas izquierda/derecha).
- Vista de mes completo.
- Drag para mover entrenamientos entre días.
- Integración con Google Calendar.

#### 17. Dependencias
- `TrainingStatusBadge` de `../shared`.
- Interfaces de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `Training.tsx`.
- Hermanos: `ExerciseList` (al lado derecho).
- Hijos: `TrainingStatusBadge`.

---

### 6.5 ExerciseList

#### 1. Objetivo
Listar ejercicios específicos del plan de entrenamiento actual con toda la información técnica necesaria para la ejecución.

#### 2. Responsabilidad
Renderizar una lista vertical scrollable de ejercicios, donde cada uno muestra imagen, nombre, series, repeticiones, grupo muscular (con badge) y un botón "Ver".

#### 3. Qué problema resuelve
Centraliza todos los ejercicios del plan actual en un solo lugar accesible, facilitando al usuario o profesional una revisión rápida de la rutina sin abrir cada ejercicio individualmente.

#### 4. Ubicación dentro de la interfaz
Panel inferior central, entre `TrainingCalendar` e `InjuryNotifications`.

#### 5. Diseño visual detallado

**Panel wrapper**:
- Background: `var(--color-bg-surface)`.
- Border: `1px solid var(--color-border)`.
- Border radius: `var(--radius-lg)`.
- Padding: 20px.

**Header del panel**:
- Título: "Ejercicios", font-size 16px, font-weight 600.
- Subtítulo: "Lista de ejercicios del plan actual", font-size 12px, color `var(--color-text-tertiary)`, margin-top 2px.

**Lista vertical**:
- Layout: flex column, gap 8px.
- Max-height: 400px con scroll interno.
- Scrollbar: Estilizada (width 4px, thumb `var(--color-border)`, track transparent).

**Cada ejercicio (ExerciseItem)**:
- Reutiliza componente `ExerciseItem`.
- Ver especificación completa en sección 7.5.

**Empty state**:
- Si no hay ejercicios: Mostrar texto "No hay ejercicios registrados" con icono `Dumbbell` size 32, color `var(--color-text-tertiary)`.

**Responsive**:
- ≤768px: Padding 16px.
- ≤480px: Lista ocupa 100% del ancho.

**Dark mode**: Automático vía tokens.

#### 6. Props
```typescript
interface ExerciseListProps {
  exercises: Exercise[]
  onViewExercise: (id: string) => void
  className?: string
}
```

#### 7. Eventos
- `onViewExercise`: Disparado al hacer click en el botón "Ver" de cada ejercicio.

#### 8. Estado interno
- Ninguno. Stateless.

#### 9. Interfaces TypeScript
```typescript
interface ExerciseListProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- Ninguno directamente. Usa `ExerciseItem` (componente interno del módulo).

#### 11. Componentes hijos
- `ExerciseItem` — Uno por cada ejercicio.

#### 12. Casos de uso
- Revisión de ejercicios antes de una sesión.
- Profesional ajustando la rutina.

#### 13. Variantes
- **Con datos**: Lista de ejercicios.
- **Sin datos**: Empty state inline.

#### 14. Cuándo renderizarlo
- Siempre visible en el layout de 3 columnas inferior.
- Se renderiza con los ejercicios del plan activo o del día seleccionado.

#### 15. Accesibilidad
- Panel: `role="region"` con `aria-label="Lista de ejercicios"`.
- Lista: `role="list"`.
- Cada ejercicio: `role="listitem"`.
- Botón "Ver": `aria-label="Ver detalles de [nombre del ejercicio]"`.

#### 16. Posibles mejoras futuras
- Drag & drop para reordenar ejercicios.
- Filtro por grupo muscular.
- Búsqueda de ejercicios.
- Modo edición (reorder, agregar, eliminar).

#### 17. Dependencias
- `ExerciseItem` de `../exercises/ExerciseItem`.
- Interfaces de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `Training.tsx`.
- Hermanos: `TrainingCalendar` (izquierda), `InjuryNotifications` (derecha).
- Hijos: `ExerciseItem`.

---

### 6.6 InjuryNotifications

#### 1. Objetivo
Mostrar notificaciones de lesiones reportadas por usuarios, permitiendo al profesional dar seguimiento rápido.

#### 2. Responsabilidad
Renderizar una lista de tarjetas de notificación de lesiones, cada una con icono de advertencia, nombre del usuario, descripción, fecha y botón "Ver detalles". Incluir un botón general "Gestionar lesiones" al final.

#### 3. Qué problema resuelve
Mantiene al profesional informado sobre lesiones activas que requieren atención inmediata, sin necesidad de buscar en secciones médicas o de historial.

#### 4. Ubicación dentro de la interfaz
Panel inferior derecho, al lado de `ExerciseList`.

#### 5. Diseño visual detallado

**Panel wrapper**:
- Background: `var(--color-bg-surface)`.
- Border: `1px solid var(--color-border)`.
- Border radius: `var(--radius-lg)`.
- Padding: 20px.

**Header del panel**:
- Título: "Notificaciones de Lesiones", font-size 16px, font-weight 600.

**Lista de notificaciones**:
- Layout: flex column, gap 10px.
- Max-height: 360px con scroll interno.
- Scrollbar: Estilizada.

**Cada notificación (InjuryNotificationCard - componente interno)**:
- Background: `var(--color-bg-surface-secondary)`.
- Border-radius: `var(--radius-md)`.
- Padding: 14px 16px.
- Layout: flex column, gap 8px.

- **Fila superior**:
  - Flex row, justify space-between, align center.
  - Lado izquierdo: flex row, gap 10px, align center.
    - Icono de advertencia: `AlertTriangle` size 18, color `var(--color-warning)`.
    - Nombre del usuario: font-size 14px, font-weight 600, color `var(--color-text-primary)`.
  - Lado derecho: Badge de severidad.
    - Leve: Badge variant="success", label "Leve".
    - Moderada: Badge variant="warning", label "Moderada".
    - Grave: Badge variant="error", label "Grave".

- **Descripción**:
  - Font-size 13px, color `var(--color-text-secondary)`, line-height 1.5.

- **Fila inferior**:
  - Flex row, justify space-between, align center.
  - Fecha: font-size 12px, color `var(--color-text-tertiary)`.
  - Botón "Ver detalles": Button variant="ghost", size="sm".

**Hover en tarjeta**:
- Background ligeramente más oscuro: `var(--color-bg-surface-hover)`.

**Botón "Gestionar lesiones"**:
- Button variant="secondary", fullWidth.
- Icono: `Shield` size 16.
- Margin-top: 12px.

**Empty state**:
- Sin notificaciones:
  - Icono: `Heart` size 32, color `var(--color-success)`.
  - Texto: "Sin notificaciones de lesiones", font-size 13px, color `var(--color-text-tertiary)`.
  - Subtexto: "Todo está bien por aquí", font-size 12px.

**Responsive**:
- ≤768px: Padding 16px.
- ≤480px: Lista ocupa 100% del ancho.

**Dark mode**: Automático vía tokens.

#### 6. Props
```typescript
interface InjuryNotificationsProps {
  injuries: InjuryNotification[]
  onViewInjury: (id: string) => void
  onManageInjuries: () => void
  className?: string
}
```

#### 7. Eventos
- `onViewInjury`: Disparado al hacer click en "Ver detalles" de una notificación.
- `onManageInjuries`: Disparado al hacer click en "Gestionar lesiones".

#### 8. Estado interno
- Ninguno. Stateless.

#### 9. Interfaces TypeScript
```typescript
interface InjuryNotificationsProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Badge` de `../ui` — Para la severidad.
- `Button` de `../ui`.

#### 11. Componentes hijos
- Componente interno `InjuryNotificationCard` (definido en el mismo archivo, no exportado).

#### 12. Casos de uso
- Profesional revisando lesiones activas antes de asignar rutinas.
- Administrador del gimnasio monitoreando lesiones reportadas.

#### 13. Variantes
- **Con datos**: Lista de notificaciones.
- **Sin datos**: Empty state de "todo bien".
- **Con notificaciones graves**: Se podrían destacar con borde izquierdo `var(--color-error)`.

#### 14. Cuándo renderizarlo
- Siempre visible en el layout de 3 columnas inferior.
- Se renderiza con todas las lesiones activas.

#### 15. Accesibilidad
- Panel: `role="region"` con `aria-label="Notificaciones de lesiones"`.
- Lista: `role="list"`.
- Cada notificación: `role="listitem"`, `aria-label="Lesión de [nombre]: [descripción]"`.
- Icono de advertencia: `aria-hidden="true"` (el significado está en el texto).
- Botón "Ver detalles": `aria-label="Ver detalles de lesión de [nombre]"`.

#### 16. Posibles mejoras futuras
- Filtro por severidad.
- Contador de notificaciones no leídas.
- Notificación push en tiempo real.
- Integración con sistema médico.

#### 17. Dependencias
- `Badge` y `Button` de `../ui`.
- `lucide-react`: `AlertTriangle`, `Heart`, `Shield`.
- Interfaces de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `Training.tsx`.
- Hermano: `ExerciseList` (a la izquierda).
- No tiene hijos componentizados (usa `InjuryNotificationCard` interno).

---

## 7. Componentes Internos

---

### 7.1 TrainingPlanRow

#### 1. Objetivo
Renderizar una fila individual dentro de la lista de `RecentTrainingPlans`, mostrando información resumida de un plan de entrenamiento.

#### 2. Responsabilidad
Mostrar avatar del usuario, nombre del usuario, nombre del plan, nivel, fecha de actualización, estado (badge) y botón de acciones (menú dropdown).

#### 3. Qué problema resuelve
Presenta la información esencial de un plan en formato de fila compacta, permitiendo escaneo rápido de múltiples planes.

#### 4. Ubicación dentro de la interfaz
Dentro de `RecentTrainingPlans`, en la lista scrollable.

#### 5. Diseño visual detallado

**Layout**: flex row, align center, justify space-between, gap 12px.

**Padding**: 12px 14px.

**Border-radius**: `var(--radius-md)`.

**Hover**: Background `var(--color-bg-surface-hover)`, transición 0.15s.

**Sección izquierda**:
- Flex row, align center, gap 10px.
- Avatar del usuario: size "sm" (32x32px), src del avatar, name del usuario.
- Info text: flex column.
  - Nombre del plan: font-size 14px, font-weight 600, color `var(--color-text-primary)`.
  - Nombre del usuario: font-size 12px, color `var(--color-text-tertiary)`.

**Sección central**:
- Flex column (en desktop) o hidden (en mobile).
- Nivel: Badge variant="neutral", size "sm", label del nivel (ej: "Intermedio").
- Fecha de actualización: font-size 11px, color `var(--color-text-tertiary)`.

**Sección derecha**:
- Flex row, align center, gap 8px.
- `TrainingStatusBadge` con el estado del plan.
- Botón de acciones: `<MoreVertical size={16}>`, color `var(--color-text-tertiary)`.
  - Hover: background `var(--color-bg-surface-hover)`, color `var(--color-text-primary)`.
  - Al hacer click: Abre `TrainingActionMenu`.
- Wrapper del botón y menú: `position: relative`.

**Responsive**:
- ≤768px: Se ocultan las columnas de nivel y fecha. Se muestra solo avatar + nombre + badge + menú.
- ≤480px: Se oculta el badge de nivel. Solo avatar + nombre + menú.

**Dark mode**: Automático vía tokens.

#### 6. Props
```typescript
interface TrainingPlanRowProps {
  plan: TrainingPlan
  isMenuOpen: boolean
  onToggleMenu: () => void
  onCloseMenu: () => void
  onView: (id: string) => void
  onAction: (id: string, action: TrainingAction) => void
}
```

#### 7. Eventos
- `onToggleMenu`: Click en botón de三点 (MoreVertical).
- `onCloseMenu`: Click fuera del menú (manejado internamente por TrainingActionMenu).
- `onView`: Click en "Ver" del menú de acciones.
- `onAction`: Selección de opción del menú.

#### 8. Estado interno
- Ninguno. El estado del menú se maneja en el padre (`RecentTrainingPlans`).

#### 9. Interfaces TypeScript
```typescript
interface TrainingPlanRowProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Avatar` de `../ui`.
- `Badge` de `../ui` (para el nivel).

#### 11. Componentes hijos
- `TrainingStatusBadge`.
- `TrainingActionMenu`.

#### 12. Casos de uso
- Lista de planes recientes.
- Cualquier lista que muestre planes de entrenamiento.

#### 13. Variantes
- **Con menú abierto**: Muestra el dropdown.
- **Con menú cerrado**: Estado normal.

#### 14. Cuándo renderizarlo
- Dentro de `RecentTrainingPlans` para cada plan.

#### 15. Accesibilidad
- Fila: `role="listitem"`.
- Botón de acciones: `aria-label="Acciones para [nombre del plan]"`, `aria-haspopup="true"`, `aria-expanded={isMenuOpen}`.

#### 16. Posibles mejoras futuras
- Click en toda la fila para ver detalles (no solo el botón).
- Indicador de drag para reordenar.
- Swipe actions en mobile.

#### 17. Dependencias
- `Avatar`, `Badge` de `../ui`.
- `TrainingStatusBadge`, `TrainingActionMenu` de `../shared`.

#### 18. Relación con otros componentes
- Padre: `RecentTrainingPlans`.
- Hermanos: Otros `TrainingPlanRow`.
- Hijos: `TrainingStatusBadge`, `TrainingActionMenu`, `Avatar`.

---

### 7.2 TrainingPlanCard

#### 1. Objetivo
Mostrar la información completa y detallada de un plan de entrenamiento en formato de tarjeta.

#### 2. Responsabilidad
Renderizar todos los campos de un plan: nombre, nivel, objetivo, duración, estado, profesional responsable, fecha inicio, fecha fin y origen.

#### 3. Qué problema resuelve
Centraliza la visualización de un plan completo en una tarjeta autocontenido, útil para vistas de detalle o para usar dentro de modales y paneles expandidos.

#### 4. Ubicación dentro de la interfaz
Dentro de `TrainingDetailsModal` como contenido principal. También puede usarse como tarjeta standalone.

#### 5. Diseño visual detallado

**Layout**: flex column, gap 16px.

**Header de la tarjeta**:
- Flex row, align center, gap 12px.
- Icono del plan: Contenedor 44x44px, background `var(--color-primary-soft)`, border-radius `var(--radius-md)`, flex center.
  - Ícono: `Dumbbell` size 22, color `var(--color-primary)`.
- Info: flex column.
  - Nombre del plan: font-size 16px, font-weight 700, color `var(--color-text-primary)`.
  - Objetivo: font-size 13px, color `var(--color-text-secondary)`.

**Grid de campos**:
- `display: grid`, `grid-template-columns: repeat(2, 1fr)`, `gap: 14px`.
- Cada campo:
  - Label: font-size 12px, font-weight 500, color `var(--color-text-tertiary)`, text-transform uppercase, letter-spacing 0.5px.
  - Valor: font-size 14px, font-weight 500, color `var(--color-text-primary)`, margin-top 4px.

**Campos mostrados**:
| Label | Valor | Formato |
|-------|-------|---------|
| Nivel | Nivel del plan | Badge neutral (ej: "Intermedio") |
| Estado | Estado del plan | `TrainingStatusBadge` |
| Duración | X semanas | Texto |
| Origen | IA / Profesional | Badge (info si IA, primary si Profesional) |
| Profesional | Nombre del responsable | Texto con Avatar small |
| Fecha Inicio | DD/MM/YYYY | Texto |
| Fecha Fin | DD/MM/YYYY | Texto |

**Observaciones** (si existen):
- Sección separada con borde superior.
- Label: "Observaciones".
- Texto: font-size 13px, color `var(--color-text-secondary)`, line-height 1.6.
- Background: `var(--color-bg-surface-secondary)`, padding 12px, border-radius `var(--radius-sm)`.

**Responsive**:
- ≤768px: Grid a 1 columna.
- ≤480px: Sin cambios (ya es 1 columna).

**Dark mode**: Automático vía tokens.

#### 6. Props
```typescript
interface TrainingPlanCardProps {
  plan: TrainingPlan
  className?: string
}
```

#### 7. Eventos
- Ninguno. Componente puramente presentacional.

#### 8. Estado interno
- Ninguno.

#### 9. Interfaces TypeScript
```typescript
interface TrainingPlanCardProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Badge` de `../ui`.
- `Avatar` de `../ui`.
- `TrainingStatusBadge`.

#### 11. Componentes hijos
- `TrainingStatusBadge` — Para el estado.
- `Badge` — Para nivel y origen.

#### 12. Casos de uso
- Dentro de `TrainingDetailsModal`.
- Vista de detalle de plan en una página dedicada.
- Tarjeta de resumen en其他 secciones.

#### 13. Variantes
- **Completa**: Todos los campos.
- **Compacta**: Solo header + nivel + estado (para usar en listas).
- **Con observaciones**: Incluye la sección de observaciones.
- **Sin observaciones**: Se omite la sección.

#### 14. Cuándo renderizarlo
- Dentro de `TrainingDetailsModal` cuando se selecciona un plan.
- Puede reutilizarse en cualquier vista que necesite mostrar un plan completo.

#### 15. Accesibilidad
- Tarjeta: `role="article"` con `aria-label="Plan: [nombre]"`.

#### 16. Posibles mejoras futuras
- Modo edición inline.
- Exportar como PDF.
- Comparar dos planes lado a lado.

#### 17. Dependencias
- `Badge`, `Avatar` de `../ui`.
- `TrainingStatusBadge` de `../shared`.
- `lucide-react`: `Dumbbell`.

#### 18. Relación con otros componentes
- Padre: `TrainingDetailsModal` (principal), o cualquier componente que necesite una vista de plan.
- Hermanos: Ninguno (es un componente de bloque completo).

---

### 7.3 RoutineCard

#### 1. Objetivo
Mostrar la información de una rutina individual: nombre, día, grupo muscular y observaciones.

#### 2. Responsabilidad
Renderizar una tarjeta compacta con los datos de una rutina y un botón "Ver" para ver detalles.

#### 3. Qué problema resuelve
Presenta una rutina de forma visualmente atractiva y escaneable, facilitando al usuario identificar rápidamente el día y grupo muscular de cada rutina.

#### 4. Ubicación dentro de la interfaz
Dentro de `TrainingDetailsModal` (sección de rutinas) y potencialmente en `RecentTrainingPlans`.

#### 5. Diseño visual detallado

**Layout**: flex column, gap 10px.

**Padding**: 14px 16px.

**Background**: `var(--color-bg-surface-secondary)`.

**Border-radius**: `var(--radius-md)`.

**Fila superior**:
- Flex row, justify space-between, align center.
- Lado izquierdo:
  - Nombre de la rutina: font-size 14px, font-weight 600, color `var(--color-text-primary)`.
- Lado derecho:
  - Badge del grupo muscular: Badge variant="primary", size "sm", label capitalizado del grupo muscular.

**Fila inferior**:
- Flex row, gap 12px, align center.
- Día: font-size 12px, color `var(--color-text-secondary)`, con icono `Calendar` size 12.
- Observaciones (si existen): font-size 12px, color `var(--color-text-tertiary)`, text-truncate a 1 línea.

**Botón "Ver"**:
- Button variant="ghost", size "sm".
- Posicionado al final de la fila inferior.

**Hover**:
- Background ligeramente más oscuro: `var(--color-bg-surface-hover)`.

**Responsive**:
- ≤768px: Se ocultan las observaciones.

**Dark mode**: Automático.

#### 6. Props
```typescript
interface RoutineCardProps {
  routine: Routine
  onView: (id: string) => void
  className?: string
}
```

#### 7. Eventos
- `onView`: Disparado al hacer click en "Ver".

#### 8. Estado interno
- Ninguno.

#### 9. Interfaces TypeScript
```typescript
interface RoutineCardProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Badge` de `../ui`.
- `Button` de `../ui`.

#### 11. Componentes hijos
- Ninguno adicional.

#### 12. Casos de uso
- Lista de rutinas dentro de un plan de entrenamiento.
- Vista expandida de un plan en el modal de detalles.

#### 13. Variantes
- **Con observaciones**: Muestra la línea de observaciones.
- **Sin observaciones**: Solo nombre + día + grupo muscular.

#### 14. Cuándo renderizarlo
- Dentro de `TrainingDetailsModal` en la sección "Rutinas".
- En listas de rutinas del plan activo.

#### 15. Accesibilidad
- Tarjeta: `role="article"` con `aria-label="Rutina [nombre], [día]"`.
- Botón: `aria-label="Ver detalles de rutina [nombre]"`.

#### 16. Posibles mejoras futuras
- Expandible para mostrar ejercicios inline.
- Indicador de progreso (ejercicios completados / total).

#### 17. Dependencias
- `Badge`, `Button` de `../ui`.
- Interfaces de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `TrainingDetailsModal`.
- Hermanos: Otros `RoutineCard`.

---

### 7.4 ExercisePreview

#### 1. Objetivo
Mostrar una miniatura compacta de un ejercicio para listas horizontales, como la de `UpcomingTraining`.

#### 2. Responsabilidad
Renderizar un elemento visual pequeño con la imagen del ejercicio y su nombre, envuelto en un tooltip.

#### 3. Qué problema resuelve
Permite al usuario ver rápidamente los ejercicios de una sesión sin necesidad de abrir cada uno. La miniatura visual acelera el reconocimiento.

#### 4. Ubicación dentro de la interfaz
Dentro de `UpcomingTraining`, en la lista horizontal de ejercicios.

#### 5. Diseño visual detallado

**Layout**: flex column, align center, gap 6px.

**Ancho fijo**: 72px.

**Miniatura (imagen)**:
- Width: 72px, height: 56px.
- Border-radius: `var(--radius-sm)`.
- Background: `var(--color-bg-surface-secondary)`.
- Object-fit: cover.
- Si no hay imagen: Mostrar icono `Dumbbell` size 20, color `var(--color-text-tertiary)`, centrado.

**Nombre**:
- Font-size: 11px, font-weight 500, color `var(--color-text-primary)`.
- Text-align: center.
- Max-width: 72px.
- Overflow: hidden, text-overflow: ellipsis, white-space nowrap.

**Tooltip**:
- Contiene: Nombre completo del ejercicio + "Ver detalles".
- Posición: top.

**Hover**:
- Opacidad de la miniatura: 0.85.
- Scale: 1.02 (transform: scale(1.02)).

**Transición**: 0.15s ease.

**Responsive**:
- Sin cambios significativos. Siempre 72px de ancho.

**Dark mode**: Automático.

#### 6. Props
```typescript
interface ExercisePreviewProps {
  exercise: Exercise
  onClick?: (id: string) => void
}
```

#### 7. Eventos
- `onClick`: Disparado al hacer click en la miniatura.

#### 8. Estado interno
- Ninguno.

#### 9. Interfaces TypeScript
```typescript
interface ExercisePreviewProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Tooltip` de `../ui`.

#### 11. Componentes hijos
- Ninguno adicional.

#### 12. Casos de uso
- Lista horizontal de ejercicios en `UpcomingTraining`.
- Carrusel de ejercicios en cualquier panel.

#### 13. Variantes
- **Con imagen**: Muestra la foto.
- **Sin imagen**: Muestra icono placeholder.

#### 14. Cuándo renderizarlo
- Dentro de `UpcomingTraining` para cada ejercicio de la sesión próxima.

#### 15. Accesibilidad
- Elemento: `role="button"`, `tabIndex={0}`, `aria-label="Ejercicio: [nombre]"`.
- Enter/Space activa `onClick`.

#### 16. Posibles mejoras futuras
- Click para ver animación del ejercicio.
- Drag para agregar a favoritos.
- Preview de video en hover.

#### 17. Dependencias
- `Tooltip` de `../ui`.
- `lucide-react`: `Dumbbell`.

#### 18. Relación con otros componentes
- Padre: `UpcomingTraining`.
- Hermanos: Otros `ExercisePreview`.

---

### 7.5 ExerciseItem

#### 1. Objetivo
Renderizar una fila completa de ejercicio con toda la información técnica necesaria para su ejecución.

#### 2. Responsabilidad
Mostrar imagen, nombre, series, repeticiones, grupo muscular (con badge) y botón "Ver" de cada ejercicio.

#### 3. Qué problema resuelve
Presenta los datos de un ejercicio de forma clara y organizada, facilitando al usuario o profesional la comprensión rápida de la rutina.

#### 4. Ubicación dentro de la interfaz
Dentro de `ExerciseList`, en la lista vertical scrollable.

#### 5. Diseño visual detallado

**Layout**: flex row, align center, gap 12px.

**Padding**: 12px 14px.

**Border-radius**: `var(--radius-md)`.

**Background**: `var(--color-bg-surface-secondary)`.

**Hover**: Background `var(--color-bg-surface-hover)`, transición 0.15s.

**Imagen**:
- Width: 48px, height: 48px.
- Border-radius: `var(--radius-sm)`.
- Object-fit: cover.
- Sin imagen: Contenedor con background `var(--color-bg-surface-hover)`, icono `Dumbbell` size 20, color `var(--color-text-tertiary)`.

**Info principal** (flex column, flex 1):
- Nombre: font-size 14px, font-weight 600, color `var(--color-text-primary)`.
- Detalles: font-size 12px, color `var(--color-text-secondary)`.
  - Formato: "X series × Y reps" (ej: "4 series × 12 reps").

**Badge de grupo muscular**:
- Badge variant="primary", size "sm".
- Label: nombre capitalizado del grupo muscular (ej: "Pecho").

**Botón "Ver"**:
- Button variant="ghost", size "sm".
- Texto: "Ver".

**Responsive**:
- ≤768px: Se ocultan las series/repeticiones del preview, se muestran solo en tooltip.
- ≤480px: Imagen reduce a 40x40px.

**Dark mode**: Automático.

#### 6. Props
```typescript
interface ExerciseItemProps {
  exercise: Exercise
  onView: (id: string) => void
  className?: string
}
```

#### 7. Eventos
- `onView`: Disparado al hacer click en "Ver".

#### 8. Estado interno
- Ninguno.

#### 9. Interfaces TypeScript
```typescript
interface ExerciseItemProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Badge` de `../ui`.
- `Button` de `../ui`.

#### 11. Componentes hijos
- Ninguno adicional.

#### 12. Casos de uso
- Lista de ejercicios en un plan de entrenamiento.
- Lista de ejercicios del día.

#### 13. Variantes
- **Con imagen**: Muestra la foto.
- **Sin imagen**: Muestra placeholder.
- **Compacta**: En mobile, oculta detalles secundarios.

#### 14. Cuándo renderizarlo
- Dentro de `ExerciseList` para cada ejercicio.

#### 15. Accesibilidad
- Fila: `role="listitem"`.
- Imagen: `alt="[nombre del ejercicio]"`.
- Botón: `aria-label="Ver detalles de [nombre del ejercicio]"`.

#### 16. Posibles mejoras futuras
- Expandible para mostrar series detalladas.
- Indicador de completado (checkbox).
- Swipe actions en mobile.

#### 17. Dependencias
- `Badge`, `Button` de `../ui`.
- `lucide-react`: `Dumbbell`.

#### 18. Relación con otros componentes
- Padre: `ExerciseList`.
- Hermanos: Otros `ExerciseItem`.

---

### 7.6 TrainingStatusBadge

#### 1. Objetivo
Renderizar un badge de estado para planes de entrenamiento, mapeando automáticamente el estado a su variante visual correspondiente.

#### 2. Responsabilidad
Recibir un `TrainingPlanStatus` y renderizar un `Badge` con el color, label y dot indicator correctos.

#### 3. Qué problema resuelve
Centraliza la lógica de representación visual de estados, evitando duplicación de configuración de colores y labels en múltiples componentes.

#### 4. Ubicación dentro de la interfaz
Dentro de `TrainingPlanRow`, `TrainingPlanCard`, `TrainingCalendar` (para sesiones), y cualquier componente que necesite mostrar el estado de un plan.

#### 5. Diseño visual detallado

**Componente wrapper**: No tiene estilos propios. Delega todo a `Badge`.

**Mapeo de estados**:

| Estado | Badge variant | Label | Dot |
|--------|--------------|-------|-----|
| `activo` | `success` | "Activo" | `true` |
| `suspendido` | `warning` | "Suspendido" | `true` |
| `finalizado` | `neutral` | "Finalizado" | `false` |
| `pendiente` | `info` | "Pendiente" | `true` |

**Responsive**: Se adapta al padre.

**Dark mode**: Hereda de Badge.

#### 6. Props
```typescript
interface TrainingStatusBadgeProps {
  status: TrainingPlanStatus
  size?: "sm" | "md"
}
```

#### 7. Eventos
- Ninguno. Componente puramente presentacional.

#### 8. Estado interno
- Ninguno.

#### 9. Interfaces TypeScript
```typescript
interface TrainingStatusBadgeProps { /* arriba */ }

// Lookup map (no exportado)
const STATUS_MAP: Record<TrainingPlanStatus, {
  variant: "success" | "warning" | "error" | "neutral" | "info"
  label: string
  dot: boolean
}>
```

#### 10. Componentes reutilizados
- `Badge` de `../ui`.

#### 11. Componentes hijos
- Ninguno.

#### 12. Casos de uso
- Filas de planes en `RecentTrainingPlans`.
- Tarjetas de planes en `TrainingPlanCard`.
- Calendario de entrenamientos.
- Modales de detalles.

#### 13. Variantes
- **Por estado**: 4 variantes visuales según la tabla de mapeo.
- **Tamaño**: `sm` (11px) o `md` (12px) — delegado a Badge.

#### 14. Cuándo renderizarlo
- Cualquier lugar que necesite indicar el estado de un plan de entrenamiento.

#### 15. Accesibilidad
- Hereda de Badge. El `aria-label` del padre debería describir el contexto.

#### 16. Posibles mejoras futuras
- Animación de transición entre estados.
- Estado "en progreso" con porcentaje.

#### 17. Dependencias
- `Badge` de `../ui`.
- `TrainingPlanStatus` de `../../types/training`.

#### 18. Relación con otros componentes
- Usado por: `TrainingPlanRow`, `TrainingPlanCard`, `TrainingCalendar`.

---

### 7.7 TrainingActionMenu

#### 1. Objetivo
Proporcionar un menú dropdown reutilizable con acciones estándar para planes de entrenamiento.

#### 2. Responsabilidad
Renderizar un dropdown con las opciones: Ver, Editar, Duplicar, Eliminar. Gestionar click outside para cerrarse.

#### 3. Qué problema resuelve
Centraliza el menú de acciones de planes, evitando duplicación del patrón dropdown en múltiples componentes. Sigue exactamente el mismo patrón que `ReservationActionMenu`.

#### 4. Ubicación dentro de la interfaz
Dentro de `TrainingPlanRow`, posicionado相对于 al botón de三点 (MoreVertical).

#### 5. Diseño visual detallado

**Posicionamiento**: `position: absolute`, `top: 100%`, `right: 0`, `z-index: 50`.

**Fondo**: `var(--color-bg-surface)`.

**Border**: `1px solid var(--color-border)`.

**Border-radius**: `var(--radius-sm)`.

**Box-shadow**: `0 4px 16px rgba(0, 0, 0, 0.1)`.

**Min-width**: 180px.

**Padding**: 4px.

**Cada opción**:
- Layout: flex row, align center, gap 8px.
- Padding: 8px 12px.
- Font-size: 13px.
- Color: `var(--color-text-primary)`.
- Border-radius: `var(--radius-sm)`.
- Cursor: pointer.
- Transición: background 0.15s.
- Text-align: left.
- Width: 100%.
- Border: none.
- Background: none.

**Hover**: Background `var(--color-bg-surface-hover)`.

**Opción "Eliminar"**:
- Color: `var(--color-error)`.
- Hover: Background `#FEE2E2` (light) / `rgba(239, 68, 68, 0.1)` (dark — se maneja con CSS var si es posible, o se hardcodea la opacidad).

**Íconos por opción**:
| Opción | Ícono | Tamaño |
|--------|-------|--------|
| Ver | `Eye` | 14px |
| Editar | `Pencil` | 14px |
| Duplicar | `Copy` | 14px |
| Eliminar | `Trash2` | 14px |

**Cierre**: Click outside manejado por `useRef` + `mousedown` listener (mismo patrón que `ReservationActionMenu`).

**Responsive**:
- Sin cambios significativos. Se adapta al contenedor.

**Dark mode**: Automático vía tokens. La opción danger en dark mode necesita `background` ajustado: `rgba(239, 68, 68, 0.1)` en hover.

#### 6. Props
```typescript
interface TrainingActionMenuProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (action: TrainingAction) => void
  actions?: TrainingAction[]
}
```

#### 7. Eventos
- `onClose`: Disparado al hacer click fuera del menú o al seleccionar una opción.
- `onSelect`: Disparado al hacer click en una opción. Recibe el `TrainingAction`.

#### 8. Estado interno
- `menuRef: RefObject<HTMLDivElement>` — Para detectar click outside.

#### 9. Interfaces TypeScript
```typescript
interface TrainingActionMenuProps { /* arriba */ }

// Lookup map (no exportado)
const ACTION_CONFIG: Record<TrainingAction, {
  label: string
  icon: LucideIcon
  danger?: boolean
}>

const ALL_ACTIONS: TrainingAction[]
```

#### 10. Componentes reutilizados
- Ninguno directamente (es un componente autónomo).

#### 11. Componentes hijos
- Ninguno.

#### 12. Casos de uso
- Menú de acciones en `TrainingPlanRow`.
- Cualquier lista de planes que necesite acciones contextuales.

#### 13. Variantes
- **Acciones completas**: Ver + Editar + Duplicar + Eliminar (default).
- **Acciones personalizadas**: Via prop `actions` se puede filtrar qué opciones mostrar.

#### 14. Cuándo renderizarlo
- Solo cuando `isOpen` es `true`. Si no, retorna `null`.

#### 15. Accesibilidad
- Menú: `role="menu"`.
- Cada opción: `role="menuitem"`.
- Navegación por teclado: Escape cierra, arrow keys navegan.
- Focus trap dentro del menú cuando está abierto.

#### 16. Posibles mejoras futuras
- Animación de apertura (scale + fade).
- Separadores entre acciones.
- Headers de sección dentro del menú.

#### 17. Dependencias
- `lucide-react`: `Eye`, `Pencil`, `Copy`, `Trash2`.
- `useRef`, `useEffect` de React.
- `TrainingAction` de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `TrainingPlanRow` (principalmente).
- Puede usarse en cualquier componente que necesite un menú de acciones de plan.

---

### 7.8 TrainingDetailsModal

#### 1. Objetivo
Mostrar toda la información de un plan de entrenamiento en un modal completo, incluyendo información general, rutinas y ejercicios.

#### 2. Responsabilidad
Renderizar un modal con secciones de: Información General (objeto, nivel, origen, profesional, duración, estado, observaciones), Rutinas (lista de `RoutineCard`), y botones de acción (Editar, Cerrar).

#### 3. Qué problema resuelve
Centraliza la vista completa de un plan en un componente modal, evitando la navegación a una página separada para ver detalles. Mantiene el contexto de la lista de planes.

#### 4. Ubicación dentro de la interfaz
Modal global del módulo, invocado desde `RecentTrainingPlans` o desde la página `Training.tsx`.

#### 5. Diseño visual detallado

**Wrapper**: Reutiliza `Modal` de `../ui` con `size="lg"`, `title="Detalle del Plan"`.

**Sección 1: Información General**:
- Header de sección: Flex row, align center, gap 8px.
  - Ícono: `FileText` size 16, color `var(--color-text-tertiary)`.
  - Título: "Información General", font-size 14px, font-weight 600.
- Margin-bottom: 12px.
- Grid de campos: `grid-template-columns: repeat(2, 1fr)`, gap 14px.
- Cada campo: Label (12px, tertiary) + Valor (14px, primary).
- Campo "Origen": Renderiza Badge (info si "ia", primary si "profesional").
- Campo "Estado": Renderiza `TrainingStatusBadge`.

**Sección 2: Rutinas**:
- Header de sección: Flex row, align center, gap 8px.
  - Ícono: `Dumbbell` size 16, color `var(--color-text-tertiary)`.
  - Título: "Rutinas", font-size 14px, font-weight 600.
  - Count: Badge neutral con el número de rutinas.
- Lista de `RoutineCard`, gap 8px.
- Cada `RoutineCard` muestra: nombre, día, grupo muscular, observaciones, y un botón "Ver" que podría expandir para mostrar los ejercicios de esa rutina.

**Sección 3: Ejercicios (expandible)**:
- Debajo de cada `RoutineCard`, sección colapsable con la lista de ejercicios de esa rutina.
- Header: "Ejercicios de esta rutina" + toggle de expand/collapse.
- Lista de `ExerciseItem` (versión compacta sin botón "Ver").

**Footer**:
- Dos botones alineados a la derecha:
  - "Cerrar": Button variant="ghost".
  - "Editar": Button variant="primary", size "sm".

**Responsive**:
- ≤768px: Grid de campos a 1 columna.
- ≤480px: Modal full-screen (size="lg" se comporta diferente).

**Dark mode**: Automático vía tokens.

#### 6. Props
```typescript
interface TrainingDetailsModalProps {
  isOpen: boolean
  plan: TrainingPlan | null
  onClose: () => void
  onEdit: (id: string) => void
}
```

#### 7. Eventos
- `onClose`: Click en "Cerrar" o click en overlay.
- `onEdit`: Click en "Editar".

#### 8. Estado interno
- `expandedRoutines: Set<string>` — IDs de las rutinas expandidas para mostrar ejercicios.
- `toggleRoutine(id: string)` — Función para agregar/quitar del Set.

#### 9. Interfaces TypeScript
```typescript
interface TrainingDetailsModalProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `Modal` de `../ui`.
- `Button` de `../ui`.
- `Badge` de `../ui`.
- `Avatar` de `../ui`.

#### 11. Componentes hijos
- `TrainingStatusBadge` — Para el estado del plan.
- `RoutineCard` — Para cada rutina.
- `ExerciseItem` — Para ejercicios dentro de rutinas expandidas.
- `TrainingPlanCard` — Alternativa: en lugar de renderizar la info inline, renderizar un `TrainingPlanCard` dentro del modal.

#### 12. Casos de uso
- Ver detalles de un plan desde la lista de planes.
- Revisar rutinas antes de editar.
- Profesional revisando plan asignado.

#### 13. Variantes
- **Con plan**: Muestra toda la información.
- **Sin plan** (`plan === null`): Retorna null.
- **Con rutinas expandidas**: Muestra ejercicios inline.
- **Todas colapsadas**: Solo muestra cards de rutina.

#### 14. Cuándo renderizarlo
- Solo cuando `isOpen` es `true` y `plan` no es null.
- Invocado desde `Training.tsx` o desde `RecentTrainingPlans`.

#### 15. Accesibilidad
- Hereda de `Modal`: Escape para cerrar, click overlay para cerrar, focus trap.
- Secciones: `role="region"` con `aria-label` descriptivo.
- Rutinas expandibles: `aria-expanded`, `aria-controls`.

#### 16. Posibles mejoras futuras
- Edición inline de campos.
- Exportar plan como PDF.
- Compartir plan con usuario.
- Historial de cambios del plan.

#### 17. Dependencias
- `Modal`, `Button`, `Badge`, `Avatar` de `../ui`.
- `TrainingStatusBadge`, `RoutineCard`, `ExerciseItem`.
- Interfaces de `../../types/training`.

#### 18. Relación con otros componentes
- Padre: `Training.tsx`.
- Usa: `TrainingPlanCard` (o renderiza la info inline), `RoutineCard`, `ExerciseItem`, `TrainingStatusBadge`.

---

### 7.9 TrainingEmptyState

#### 1. Objetivo
Mostrar un estado vacío cuando el usuario no tiene planes de entrenamiento, invitándolo a crear uno.

#### 2. Responsabilidad
Renderizar un empty state con ilustración, título, descripción y botón "Crear Plan".

#### 3. Qué problema resuelve
Guía al usuario en la primera experiencia, eliminando confusión sobre qué hacer cuando no hay datos. Reduce la tasa de abandono.

#### 4. Ubicación dentro de la interfaz
Dentro de `RecentTrainingPlans` (cuando no hay planes) o como empty state global de la página Training.

#### 5. Diseño visual detallado

**Wrapper**: Reutiliza `EmptyState` de `../ui`.

**Props para EmptyState**:
- `icon`: `<Dumbbell size={48} />` con color `var(--color-text-tertiary)`.
- `title`: "Sin planes de entrenamiento".
- `description`: "Aún no tienes un plan de entrenamiento creado. Comienza uno nuevo para seguir tu progreso."
- `actionLabel`: "Crear Plan".
- `onAction`: Callback provisto por el padre.

**Ilustración alternativa**: Si se desea una ilustración custom (SVG), se puede reemplazar el icono por un componente SVG inline. Se recomienda una ilustración de una persona con pesas o un documento con un signo más.

**Responsive**: Se adapta al componente EmptyState base.

**Dark mode**: Automático.

#### 6. Props
```typescript
interface TrainingEmptyStateProps {
  onCreatePlan: () => void
}
```

#### 7. Eventos
- `onCreatePlan`: Click en "Crear Plan".

#### 8. Estado interno
- Ninguno.

#### 9. Interfaces TypeScript
```typescript
interface TrainingEmptyStateProps { /* arriba */ }
```

#### 10. Componentes reutilizados
- `EmptyState` de `../ui`.

#### 11. Componentes hijos
- Ninguno.

#### 12. Casos de uso
- Primera vez que el usuario entra al módulo.
- Usuario que eliminó todos sus planes.
- Profesional sin planes asignados.

#### 13. Variantes
- **Global**: Empty state de la página completa.
- **Panel**: Empty state dentro de `RecentTrainingPlans` (más compacto).

#### 14. Cuándo renderizarlo
- Cuando el array de planes está vacío.

#### 15. Accesibilidad
- Hereda de EmptyState.
- Botón: `aria-label="Crear nuevo plan de entrenamiento"`.

#### 16. Posibles mejoras futuras
- Tour guiado para el primer plan.
- Templates predefinidos de planes.
- Botón "Importar plan".

#### 17. Dependencias
- `EmptyState` de `../ui`.
- `lucide-react`: `Dumbbell`.

#### 18. Relación con otros componentes
- Padre: `RecentTrainingPlans` o `Training.tsx`.
- Se muestra cuando no hay datos.

---

## 8. Página Training.tsx

**Archivo**: `src/pages/Training.tsx` + `Training.module.css`

### Estructura de la página

```
Training (page)
├── Header
│   ├── Título: "Entrenamiento"
│   └── Subtítulo: "Gestiona los planes y rutinas de entrenamiento"
├── TrainingStats
├── MainContent (grid de 2 columnas)
│   ├── RecentTrainingPlans (columna izquierda, 60%)
│   └── UpcomingTraining (columna derecha, 40%)
├── BottomContent (grid de 3 columnas)
│   ├── TrainingCalendar (columna 1, 33%)
│   ├── ExerciseList (columna 2, 33%)
│   └── InjuryNotifications (columna 3, 33%)
├── TrainingDetailsModal (global)
└── TrainingEmptyState (condicional)
```

### Layout CSS

```css
/* trainingPage */
padding: 0;

/* trainingHeader */
margin-bottom: 24px;
display: flex;
justify-content: space-between;
align-items: flex-start;
gap: 16px;

/* trainingTitle */
font-size: 24px;
font-weight: 700;
margin-bottom: 4px;

/* trainingSubtitle */
color: var(--color-text-tertiary);
font-size: 14px;

/* mainGrid */
display: grid;
grid-template-columns: 3fr 2fr;
gap: 20px;
margin-bottom: 20px;

/* bottomGrid */
display: grid;
grid-template-columns: 1fr 1fr 1fr;
gap: 20px;

/* Responsive */
@media (max-width: 1024px) {
  .mainGrid { grid-template-columns: 1fr; }
  .bottomGrid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
  .trainingHeader { flex-direction: column; }
  .bottomGrid { grid-template-columns: 1fr; }
}
```

### Mock Data

La página define mock data para todas las secciones:

```typescript
// TrainingStatsData mock
const mockStats: TrainingStatsData = {
  rutinasActivas: 12,
  rutinasActivasTrend: "+2 esta semana",
  clientesEnSeguimiento: 28,
  clientesNuevos: "+5 nuevos",
  sesionesProgramadas: 18,
  sesionesLabel: "Esta semana",
  clientesConLesiones: 2,
  requierenAtencion: "Requieren atención",
  cumplimientoPromedio: 87,
  cumplimientoLabel: "Últimos 30 días",
}

// TrainingPlan[] mock (3-5 planes)
// UpcomingSession mock (1 sesión)
// CalendarDay[] mock (7 días de la semana)
// CalendarTraining[] mock (2-3 entrenamientos del día)
// Exercise[] mock (5-8 ejercicios)
// InjuryNotification[] mock (2-3 lesiones)
```

### Estado de la página

```typescript
// Estado principal
const [plans, setPlans] = useState<TrainingPlan[]>(mockPlans)
const [selectedDate, setSelectedDate] = useState<string>(today)
const [selectedPlan, setSelectedPlan] = useState<TrainingPlan | null>(null)
const [detailsModalOpen, setDetailsModalOpen] = useState(false)
```

### Datos derivados (useMemo)

```typescript
const upcomingSession = useMemo(() => {
  return mockUpcomingSession  // o filtrar de plans
}, [plans])

const calendarTrainings = useMemo(() => {
  return mockTrainings.filter(t => /* filtrar por selectedDate */)
}, [selectedDate])

const allExercises = useMemo(() => {
  return plans.flatMap(p => p.rutinas.flatMap(r => r.ejercicios))
}, [plans])
```

### Barrel export del módulo

**Archivo**: `src/components/training/index.ts`

```typescript
export { default as TrainingStats } from "./stats/TrainingStats"
export { default as RecentTrainingPlans } from "./plans/RecentTrainingPlans"
export { default as TrainingPlanRow } from "./plans/TrainingPlanRow"
export { default as TrainingPlanCard } from "./plans/TrainingPlanCard"
export { default as UpcomingTraining } from "./upcoming/UpcomingTraining"
export { default as TrainingCalendar } from "./calendar/TrainingCalendar"
export { default as ExerciseList } from "./exercises/ExerciseList"
export { default as ExercisePreview } from "./exercises/ExercisePreview"
export { default as ExerciseItem } from "./exercises/ExerciseItem"
export { default as InjuryNotifications } from "./injuries/InjuryNotifications"
export { default as TrainingStatusBadge } from "./shared/TrainingStatusBadge"
export { default as TrainingActionMenu } from "./shared/TrainingActionMenu"
export { default as RoutineCard } from "./shared/RoutineCard"
export { default as TrainingDetailsModal } from "./modals/TrainingDetailsModal"
export { default as TrainingEmptyState } from "./modals/TrainingEmptyState"
```

---

## 9. Diagrama de Composición

```
Training.tsx (Page)
│
├── <TrainingStats stats={mockStats} />
│
├── <div className={mainGrid}>  (2 columnas)
│   │
│   ├── <RecentTrainingPlans>
│   │   │   plans={plans}
│   │   │   onViewAll={...}
│   │   │   onViewPlan={...}
│   │   │   onAction={...}
│   │   │
│   │   └── TrainingPlanRow[]  (por cada plan)
│   │       ├── <Avatar name={plan.usuario.nombre} size="sm" />
│   │       ├── <TrainingStatusBadge status={plan.estado} />
│   │       └── <TrainingActionMenu isOpen={...} onClose={...} onSelect={...} />
│   │
│   └── <UpcomingTraining>
│       │   session={upcomingSession}
│       │   onViewFullSession={...}
│       │
│       └── ExercisePreview[]  (por cada ejercicio)
│           └── <Tooltip content={exercise.nombre}>
│
├── <div className={bottomGrid}>  (3 columnas)
│   │
│   ├── <TrainingCalendar>
│   │   │   days={calendarDays}
│   │   │   trainings={calendarTrainings}
│   │   │   selectedDate={selectedDate}
│   │   │   onSelectDate={setSelectedDate}
│   │   │   onViewFullCalendar={...}
│   │   │
│   │   └── TrainingStatusBadge[]  (por cada entrenamiento del día)
│   │
│   ├── <ExerciseList>
│   │   │   exercises={allExercises}
│   │   │   onViewExercise={...}
│   │   │
│   │   └── ExerciseItem[]  (por cada ejercicio)
│   │       ├── <Badge variant="primary">{grupoMuscular}</Badge>
│   │       └── <Button variant="ghost" size="sm">Ver</Button>
│   │
│   └── <InjuryNotifications>
│       │   injuries={injuries}
│       │   onViewInjury={...}
│       │   onManageInjuries={...}
│       │
│       └── InjuryNotificationCard[]  (componente interno)
│           ├── <AlertTriangle />  (icono de advertencia)
│           └── <Badge variant={...}>{severidad}</Badge>
│
└── <TrainingDetailsModal>
    │   isOpen={detailsModalOpen}
    │   plan={selectedPlan}
    │   onClose={...}
    │   onEdit={...}
    │
    ├── TrainingPlanCard (o Info Grid inline)
    │   ├── <TrainingStatusBadge />
    │   └── <Badge /> (nivel, origen)
    │
    └── RoutineCard[]  (por cada rutina)
        ├── <Badge variant="primary">{grupoMuscular}</Badge>
        └── ExerciseItem[]  (expandible, por cada ejercicio de la rutina)
```

---

## Resumen de Archivos a Crear

| # | Archivo | Tipo | Líneas estimadas |
|---|---------|------|-----------------|
| 1 | `src/types/training.ts` | TypeScript types | ~120 |
| 2 | `src/components/training/index.ts` | Barrel export | ~20 |
| 3 | `src/components/training/stats/TrainingStats.tsx` | Component | ~65 |
| 4 | `src/components/training/stats/TrainingStats.module.css` | Styles | ~70 |
| 5 | `src/components/training/plans/RecentTrainingPlans.tsx` | Component | ~55 |
| 6 | `src/components/training/plans/RecentTrainingPlans.module.css` | Styles | ~50 |
| 7 | `src/components/training/plans/TrainingPlanRow.tsx` | Component | ~60 |
| 8 | `src/components/training/plans/TrainingPlanRow.module.css` | Styles | ~65 |
| 9 | `src/components/training/plans/TrainingPlanCard.tsx` | Component | ~80 |
| 10 | `src/components/training/plans/TrainingPlanCard.module.css` | Styles | ~70 |
| 11 | `src/components/training/upcoming/UpcomingTraining.tsx` | Component | ~75 |
| 12 | `src/components/training/upcoming/UpcomingTraining.module.css` | Styles | ~80 |
| 13 | `src/components/training/calendar/TrainingCalendar.tsx` | Component | ~90 |
| 14 | `src/components/training/calendar/TrainingCalendar.module.css` | Styles | ~100 |
| 15 | `src/components/training/exercises/ExerciseList.tsx` | Component | ~45 |
| 16 | `src/components/training/exercises/ExerciseList.module.css` | Styles | ~30 |
| 17 | `src/components/training/exercises/ExercisePreview.tsx` | Component | ~40 |
| 18 | `src/components/training/exercises/ExercisePreview.module.css` | Styles | ~45 |
| 19 | `src/components/training/exercises/ExerciseItem.tsx` | Component | ~50 |
| 20 | `src/components/training/exercises/ExerciseItem.module.css` | Styles | ~55 |
| 21 | `src/components/training/injuries/InjuryNotifications.tsx` | Component | ~85 |
| 22 | `src/components/training/injuries/InjuryNotifications.module.css` | Styles | ~70 |
| 23 | `src/components/training/shared/TrainingStatusBadge.tsx` | Component | ~25 |
| 24 | `src/components/training/shared/TrainingActionMenu.tsx` | Component | ~55 |
| 25 | `src/components/training/shared/TrainingActionMenu.module.css` | Styles | ~35 |
| 26 | `src/components/training/shared/RoutineCard.tsx` | Component | ~45 |
| 27 | `src/components/training/shared/RoutineCard.module.css` | Styles | ~40 |
| 28 | `src/components/training/modals/TrainingDetailsModal.tsx` | Component | ~120 |
| 29 | `src/components/training/modals/TrainingDetailsModal.module.css` | Styles | ~100 |
| 30 | `src/components/training/modals/TrainingEmptyState.tsx` | Component | ~20 |
| 31 | `src/components/training/modals/TrainingEmptyState.module.css` | Styles | ~5 |
| 32 | `src/pages/Training.tsx` | Page | ~180 |
| 33 | `src/pages/Training.module.css` | Styles | ~55 |

**Total**: 33 archivos, ~2,000 líneas estimadas.
