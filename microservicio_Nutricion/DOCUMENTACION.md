# Microservicio de Nutricion - Documentacion

**Puerto:** 3005  
**URL Base:** `http://localhost:3005`

---

## Tabla de Contenidos
1. [Gestion de Comidas](#1-gestion-de-comidas)
2. [Gestion de Planes de Alimentacion](#2-gestion-de-planes-de-alimentacion)
3. [Gestion de Plan-Comidas](#3-gestion-de-plan-comidas)
4. [Enums](#4-enums)
5. [Reglas de Negocio](#5-reglas-de-negocio)
6. [Base de Datos](#6-base-de-datos)

---

## 1. Gestion de Comidas

**Ruta base:** `/api/nutricion/comidas`

Permite el CRUD completo de comidas/alimentos con su informacion nutricional.

### Endpoints

| Metodo | Ruta         | Descripcion                          | Body   |
|--------|-------------|--------------------------------------|--------|
| GET    | `/lista`    | Lista todas las comidas registradas  | No     |
| GET    | `/{id}`     | Obtiene una comida por su UUID       | No     |
| POST   | `/crear`    | Crea una nueva comida                | Si     |
| PUT    | `/actualizar` | Actualiza una comida existente     | Si     |
| PUT    | `/eliminar` | Elimina una comida (soft delete)     | Si     |

### Campos de Comida

| Campo               | Tipo     | Obligatorio | Descripcion                    |
|---------------------|----------|-------------|--------------------------------|
| `com_id`            | UUID     | No (auto)   | Identificador unico            |
| `com_nombre`        | String   | Si          | Nombre (unico, max 150 chars)  |
| `com_descripcion`   | String   | No          | Descripcion (max 500 chars)    |
| `com_imagen`        | String   | No          | URL de imagen (max 300 chars)  |
| `com_calorias`      | Decimal  | Si          | Calorias por porcion           |
| `com_proteinas`     | Decimal  | Si          | Gramos de proteina             |
| `com_carbohidratos` | Decimal  | Si          | Gramos de carbohidratos        |
| `com_grasas`        | Decimal  | Si          | Gramos de grasa                |

### Ejemplos JSON

**Crear comida:**
```json
POST /api/nutricion/comidas/crear
{
  "com_nombre": "Pechuga de Pollo",
  "com_descripcion": "Pechuga de pollo a la plancha",
  "com_imagen": "https://ejemplo.com/pollo.jpg",
  "com_calorias": 165,
  "com_proteinas": 31,
  "com_carbohidratos": 0,
  "com_grasas": 3.6
}
```

**Actualizar comida:**
```json
PUT /api/nutricion/comidas/actualizar
{
  "com_id": "uuid-aqui",
  "com_nombre": "Pechuga de Pollo Organica",
  "com_descripcion": "Pechuga organica a la plancha",
  "com_imagen": "https://ejemplo.com/pollo2.jpg",
  "com_calorias": 165,
  "com_proteinas": 31,
  "com_carbohidratos": 0,
  "com_grasas": 3.6
}
```

**Eliminar comida:**
```json
PUT /api/nutricion/comidas/eliminar
{
  "com_id": "uuid-aqui"
}
```

### Validaciones
- El nombre de la comida debe ser unico
- Calorias, proteinas, carbohidratos y grasas son obligatorios

---

## 2. Gestion de Planes de Alimentacion

**Ruta base:** `/api/nutricion/planes`

Permite crear, consultar y gestionar planes de alimentacion para personas. Un persona puede tener multiples planes historicos pero solo uno ACTIVO a la vez.

### Endpoints

| Metodo | Ruta                                    | Descripcion                                              | Body   |
|--------|----------------------------------------|----------------------------------------------------------|--------|
| GET    | `/lista`                               | Lista todos los planes                                   | No     |
| GET    | `/{id}`                                | Obtiene un plan por UUID                                 | No     |
| GET    | `/persona/{personaId}`                 | Obtiene todos los planes de una persona (orden DESC)     | No     |
| GET    | `/activos/{personaId}`                 | Obtiene el plan ACTIVO de una persona                    | No     |
| GET    | `/estado/{estado}`                     | Filtra planes por estado                                 | No     |
| GET    | `/nutricionista/{nutricionistaId}`     | Obtiene todos los planes de un nutricionista             | No     |
| POST   | `/crear`                               | Crea un nuevo plan                                       | Si     |
| PUT    | `/actualizar`                          | Actualiza un plan existente                              | Si     |
| PUT    | `/activar/{id}`                        | Activa un plan (desactiva los demas de la persona)       | No     |
| PUT    | `/finalizar/{id}`                      | Finaliza un plan (ya no se puede modificar)              | No     |
| PUT    | `/suspender/{id}`                      | Suspende un plan                                         | No     |

### Campos de Plan de Alimentacion

| Campo                   | Tipo      | Obligatorio | Descripcion                          |
|-------------------------|-----------|-------------|--------------------------------------|
| `pla_id`                | UUID      | No (auto)   | Identificador unico                  |
| `pla_per_id`            | UUID      | Si          | ID de la persona                     |
| `pla_objetivo`          | String    | Si          | Objetivo del plan (max 250 chars)    |
| `pla_fecha_inicio`      | Date      | Si          | Fecha de inicio (YYYY-MM-DD)         |
| `pla_fecha_fin`         | Date      | No          | Fecha de fin (debe ser > inicio)     |
| `pla_origen`            | Enum      | No          | PROFESIONAL, IA o MIXTO              |
| `pla_pro_id`            | Long      | Si          | ID del profesional (nutricionista/medico)       |
| `pla_estado`            | Enum      | No (auto)   | ACTIVO, FINALIZADO, SUSPENDIDO       |

### Estados del Plan

- **ACTIVO** - Plan en uso actualmente (solo 1 por persona)
- **FINALIZADO** - Plan terminado (no se puede modificar ni agregar comidas)
- **SUSPENDIDO** - Plan pausado temporalmente

### Ejemplos JSON

**Crear plan:**
```json
POST /api/nutricion/planes/crear
{
  "personaId": 1,
  "objetivo": "Ganar masa muscular",
  "fechaInicio": "2026-07-12",
  "origen": "PROFESIONAL",
  "nutricionistaId": 1
}
```

**Actualizar plan:**
```json
PUT /api/nutricion/planes/actualizar
{
  "id": 1,
  "personaId": 1,
  "objetivo": "Perder grasa corporal",
  "fechaInicio": "2026-07-12",
  "origen": "IA",
  "nutricionistaId": 1
}
```

### Validaciones
- La fecha fin debe ser posterior a la fecha inicio
- Planes de origen IA requieren un nutricionista asignado
- No se pueden modificar planes FINALIZADOS
- Solo un plan puede estar ACTIVO por persona

---

## 3. Gestion de Plan-Comidas

**Ruta base:** `/api/nutricion/plan-comidas`

Asocia comidas a planes de alimentacion, indicando dia, horario y porcion.

### Endpoints

| Metodo | Ruta                                             | Descripcion                                | Body   |
|--------|--------------------------------------------------|--------------------------------------------|--------|
| GET    | `/plan/{planId}`                                 | Lista comidas asignadas a un plan          | No     |
| GET    | `/plan/{planId}/dia/{diaSemana}`                 | Lista comidas de un plan por dia           | No     |
| POST   | `/crear`                                         | Asigna una comida a un plan                | Si     |
| PUT    | `/actualizar`                                    | Actualiza una asignacion                   | Si     |
| DELETE | `/{id}`                                          | Elimina una asignacion por UUID            | No     |

### Campos de Plan-Comida

| Campo                        | Tipo     | Obligatorio | Descripcion                    |
|------------------------------|----------|-------------|--------------------------------|
| `plan_com_id`                | UUID     | No (auto)   | Identificador unico            |
| `pla_id`                     | UUID     | Si          | ID del plan de alimentacion    |
| `com_id`                     | UUID     | Si          | ID de la comida                |
| `plan_com_dia_semana`        | Enum     | Si          | Dia de la semana               |
| `plan_com_horario`           | Time     | Si          | Hora de la comida (HH:mm:ss)  |
| `plan_com_cantidad_por_porcion` | Decimal | Si         | Cantidad por porcion (> 0)    |
| `plan_com_unidad_medida`     | Enum     | Si          | Unidad de medida               |

### Ejemplos JSON

**Asignar comida a plan:**
```json
POST /api/nutricion/plan-comidas/crear
{
  "pla_id": "uuid-del-plan",
  "com_id": "uuid-de-la-comida",
  "plan_com_dia_semana": "LUNES",
  "plan_com_horario": "12:00:00",
  "plan_com_cantidad_por_porcion": 200,
  "plan_com_unidad_medida": "GRAMOS"
}
```

**Actualizar asignacion:**
```json
PUT /api/nutricion/plan-comidas/actualizar
{
  "plan_com_id": "uuid-asignacion",
  "pla_id": "uuid-del-plan",
  "com_id": "uuid-de-la-comida",
  "plan_com_dia_semana": "MARTES",
  "plan_com_horario": "13:00:00",
  "plan_com_cantidad_por_porcion": 250,
  "plan_com_unidad_medida": "GRAMOS"
}
```

### Validaciones
- La cantidad por porcion debe ser mayor que cero
- No se pueden agregar/modificar/eliminar comidas en un plan FINALIZADO

---

## 4. Enums

### DiaSemana
`LUNES`, `MARTES`, `MIERCOLES`, `JUEVES`, `VIERNES`, `SABADO`, `DOMINGO`

### EstadoPlan
`ACTIVO` - `FINALIZADO` - `SUSPENDIDO`

### OrigenPlan
`PROFESIONAL` - `IA` - `MIXTO`

### UnidadMedida
`GRAMOS` - `MILILITROS` - `UNIDAD` - `TAZA` - `CUCHARADA`

---

## 5. Reglas de Negocio

1. **Un solo plan activo:** Un persona puede tener multiples planes historicos, pero solo uno puede estar en estado ACTIVO a la vez. Al crear o activar un plan, el anterior se finaliza automaticamente.

2. **Planes finalizados no se modifican:** Un plan en estado FINALIZADO no puede ser editado ni le pueden agregar/quitar comidas.

3. **Validacion de fechas:** La fecha de fin debe ser posterior a la fecha de inicio.

4. **Cantidad minima:** La cantidad por porcion debe ser mayor que cero.

5. **Planes de IA:** Los planes generados por IA requieren un nutricionista asignado para validacion.

6. **Origien por defecto:** Si no se especifica origen, se asigna PROFESIONAL.

7. **Cada plan es nuevo:** Al crear un plan, se genera un registro nuevo. Nunca se sobreescribe un plan existente.

---

## 6. Base de Datos

**Motor:** PostgreSQL 18.4  
**Base de datos:** `nutricion_db`  
**Usuario:** `admin`  
**Esquema:** `public`

### Tablas

| Tabla                    | Descripcion                            |
|--------------------------|----------------------------------------|
| `Tb_Comida`              | Comidas con info nutricional           |
| `Tb_Plan_Alimentacion`   | Planes de alimentacion                 |
| `Tb_Plan_Comida`         | Asociaciones plan-comida               |

### Configuracion JPA
- `ddl-auto=update` (crear/actualizar tablas automaticamente)
- SQL logging habilitado en DEBUG
