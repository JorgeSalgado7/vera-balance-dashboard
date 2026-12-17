# DEFINICIÓN DE LA DB

## 1. Definición general

Base de datos: DynamoDB con Single Table Design.

Vera Balance Dashboard es un sistema de uso interno y exclusivo para Vera Balance.

El sistema no implementará una arquitectura multi-tenant ni almacenará información relacionada con la administración de clínicas.

Todas las entidades persistentes del sistema se almacenarán en una única tabla de DynamoDB.

Las claves `pk` y `sk` permitirán identificar cada entidad y diferenciar los tipos de registros almacenados.

Los índices secundarios globales seguirán esta convención:

- `GSI1`: obtener todos los registros de un tipo de entidad.
- `GSI2`: consultas por relaciones entre entidades.
- `GSI3`: consultas adicionales por correo electrónico o terapeuta.

No se utilizarán operaciones `Scan`.

Los índices físicos serán compartidos por todas las entidades:

```text
GSI1: gsi1pk (partition key), gsi1sk (sort key)
GSI2: gsi2pk (partition key), gsi2sk (sort key)
GSI3: gsi3pk (partition key), gsi3sk (sort key)
```

### Entidades persistentes

| Entidad | Discriminador |
|---|---|
| Users | `USER` |
| Patients | `PATIENT` |
| Therapeutic Processes | `THERAPEUTIC_PROCESS` |
| Patient Therapeutic Processes | Relación entre paciente y proceso terapéutico |
| Records | `RECORD` |
| HomeWorks | `HOME_WORK` |

Los tipos de terapia estarán definidos mediante un archivo JSON de configuración dentro del BAAS y no serán entidades persistentes.

### Reglas generales

- Los identificadores de las entidades persistentes serán UUID.
- Los identificadores de los tipos de terapia serán strings estáticos definidos en el BAAS.
- Las fechas de creación y actualización se almacenarán en formato ISO 8601 UTC.
- Los atributos correspondientes a índices secundarios que no apliquen a una entidad deberán omitirse.
- No almacenar atributos de índices secundarios con valores `null`.
- Los valores de roles y estatus deberán almacenarse en inglés y minúsculas.
- Los demás catálogos deberán respetar los valores definidos en este documento.
- No crear tablas, índices, tipos de items ni estructuras de persistencia adicionales sin autorización.

---

## 2. Users

Representa a los usuarios autorizados para acceder a Vera Balance Dashboard.

Los usuarios podrán tener el rol de administrador o terapeuta.

### Estructura

```text
pk: string -> uuid
sk: string -> 'USER'
name: string
email: string
password: string
password_recovery_code_hash: string -> opcional, hash seguro del código de recuperación
password_recovery_expires_at: datetime -> opcional, vencimiento del código en UTC
professional_license: string
role: string -> 'admin' | 'therapist'
status: string -> 'active' | 'inactive'
gsi1pk: string -> 'USER'
gsi1sk: string -> 'USER#' + user UUID
gsi3pk: string -> 'EMAIL#' + normalized email
gsi3sk: string -> 'USER#' + user UUID
created_at: datetime
updated_at: datetime
```

### Índices

| Índice | Partition Key | Sort Key |
|---|---|---|
| Primary Key | User UUID | `USER` |
| GSI1 | `USER` | `USER#<userUUID>` |
| GSI3 | `EMAIL#<normalizedEmail>` | `USER#<userUUID>` |

Esta entidad no utiliza `GSI2`.

### Reglas

- Cada usuario tendrá un identificador UUID único.
- Los roles permitidos serán `admin` y `therapist`.
- Los estatus permitidos serán `active` e `inactive`.
- El correo electrónico deberá normalizarse antes de almacenarse y consultarse.
- El correo electrónico deberá ser único dentro del sistema.
- La contraseña deberá almacenarse mediante un hash seguro.
- Las contraseñas y sus hashes no deberán exponerse mediante respuestas HTTP.
- Únicamente el administrador podrá modificar el correo electrónico de un usuario.
- Al modificar el correo electrónico deberá actualizarse `gsi3pk`.
- La búsqueda mediante GSI3 no garantiza por sí sola la unicidad del correo electrónico.
- La creación y actualización de usuarios deberán aplicar controles que impidan correos duplicados, incluso ante solicitudes concurrentes.
- No se deberán crear estructuras adicionales de unicidad sin autorización.
- La relación entre terapeutas y pacientes se establecerá mediante los procesos terapéuticos.
- No se almacenarán relaciones con clínicas.

### Recuperación de contraseña

Los códigos de recuperación pertenecen al mismo item `USER`:

```text
pk = user UUID
sk = 'USER'
```

No se crean tablas, items ni índices adicionales.

- El código tiene exactamente seis dígitos, incluidos posibles ceros iniciales.
- Solo se almacena su hash seguro en `password_recovery_code_hash`; el código original se envía al email registrado mediante Resend.
- `password_recovery_expires_at` es la fecha UTC de emisión más cinco minutos.
- Ambos atributos son opcionales para usuarios que todavía no han solicitado recuperación y se actualizan juntos de forma atómica.
- Una nueva emisión reemplaza el hash y vencimiento anteriores. En emisiones concurrentes prevalece la última escritura completada en DynamoDB.
- La escritura requiere que el usuario siga existiendo y conserve la contraseña leída al solicitar la recuperación; no debe recrear un usuario eliminado.
- Los atributos de recuperación no forman parte de las respuestas HTTP de usuarios ni de autenticación y no se registran en logs.
- El código es de un solo uso.
- El restablecimiento deberá comprobar el hash y vencimiento y retirar ambos atributos al actualizar la contraseña mediante una operación atómica condicionada al código vigente.
- La eliminación de los atributos de recuperación corresponde al flujo de restablecimiento, no al de solicitud.

---

## 3. Therapy Types

Los tipos de terapia no serán entidades persistentes de DynamoDB.

El catálogo de tipos de terapia estará definido mediante un archivo JSON de configuración dentro del BAAS.

Nombre del archivo:

`therapy-types.json`

### Estructura

```json
[
  {
    "id": "individual",
    "name": "Individual",
    "icon": "UserOutlined"
  },
  {
    "id": "couple",
    "name": "Pareja",
    "icon": "HeartOutlined"
  },
  {
    "id": "family",
    "name": "Familiar",
    "icon": "TeamOutlined"
  },
  {
    "id": "child",
    "name": "Infantil",
    "icon": "SmileOutlined"
  }
]
```

### Catálogo

| Identificador | Nombre | Icono de Ant Design |
|---|---|---|
| `individual` | Individual | `UserOutlined` |
| `couple` | Pareja | `HeartOutlined` |
| `family` | Familiar | `TeamOutlined` |
| `child` | Infantil | `SmileOutlined` |

### Reglas

- El BAAS será la única fuente de verdad de los tipos de terapia.
- Los identificadores serán únicos, estáticos y permanentes.
- No se generarán UUID para los tipos de terapia.
- No existirán items `THERAPY_TYPE` en DynamoDB.
- No se utilizarán claves primarias ni índices secundarios para consultar tipos de terapia.
- No se almacenarán los nombres ni iconos de los tipos de terapia dentro de los procesos terapéuticos.
- Los procesos terapéuticos almacenarán únicamente el identificador del tipo de terapia.
- Los nombres e iconos podrán actualizarse mediante el archivo de configuración sin modificar los identificadores.
- Los identificadores no deberán modificarse mientras existan procesos terapéuticos relacionados con ellos.
- Los iconos se definirán como strings.
- No se almacenarán componentes React ni URLs de imágenes como parte del catálogo.
- El BAAS deberá validar que el tipo de terapia exista en el catálogo antes de crear o actualizar un proceso terapéutico.
- La consulta del catálogo no deberá realizar operaciones contra DynamoDB.
- El MFE deberá obtener los tipos de terapia mediante el endpoint `GET /therapy-types`.
- No existirán operaciones de creación, actualización o eliminación de tipos de terapia mediante la API.
- Las reglas funcionales de cada tipo de terapia estarán definidas en `docs/DEFINITIONS.md`.

---

## 4. Patients

Representa a los pacientes registrados en Vera Balance.

Un paciente es una entidad independiente que podrá participar en múltiples procesos terapéuticos.

### Estructura

```text
pk: string -> uuid
sk: string -> 'PATIENT'
gsi1pk: string -> 'PATIENT'
gsi1sk: string -> 'PATIENT#' + patient UUID
name: string
birthday: date
guardian: {
    name: string
    phone_number: string
    relationship: string
} | null
phone_number: string | null
gender: string -> 'Masculino' | 'Femenino'
educational_level: string
occupation: string
marital_status: string
partner_data: {
    name: string
    relationship_time: string
    occupation: string
} | null
religion: string
address: string
created_at: datetime
updated_at: datetime
```

### Índices

| Índice | Partition Key | Sort Key |
|---|---|---|
| Primary Key | Patient UUID | `PATIENT` |
| GSI1 | `PATIENT` | `PATIENT#<patientUUID>` |

Esta entidad no utiliza `GSI2` ni `GSI3`.

### Reglas

- Cada paciente tendrá un identificador UUID único.
- Cada paciente tendrá su propio registro de información personal.
- Un paciente podrá participar en múltiples procesos terapéuticos.
- Un paciente podrá participar en procesos terapéuticos con diferentes terapeutas.
- Un paciente podrá participar en diferentes tipos de terapia.
- No se almacenará directamente el identificador del terapeuta en el paciente.
- No se almacenará directamente el tipo de terapia en el paciente.
- No se almacenarán relaciones con clínicas.
- La relación entre pacientes y terapeutas se determinará mediante los procesos terapéuticos.
- La relación entre pacientes y tipos de terapia se determinará mediante los procesos terapéuticos.
- No se deberá duplicar un paciente únicamente porque participe en un nuevo proceso terapéutico.
- La creación de un paciente no generará automáticamente un proceso terapéutico.
- `guardian` podrá ser `null` cuando no corresponda.
- `partner_data` podrá ser `null` cuando no corresponda.
- `phone_number` podrá ser `null` cuando no corresponda.
- Las reglas de tutor, pareja y datos personales deberán respetar `docs/DEFINITIONS.md`.
- Los catálogos de género, escolaridad y estado civil deberán respetar los valores definidos en este documento.

---

## 5. Therapeutic Processes

El proceso terapéutico representa la relación entre un terapeuta y uno o más pacientes bajo un tipo de terapia específico.

Es la entidad central de Vera Balance Dashboard.

### Estructura

```text
pk: string -> uuid
sk: string -> 'THERAPEUTIC_PROCESS'
gsi1pk: string -> 'THERAPEUTIC_PROCESS'
gsi1sk: string -> 'THERAPEUTIC_PROCESS#' + process UUID
gsi3pk: string -> 'THERAPIST#' + therapist UUID
gsi3sk: string -> 'THERAPEUTIC_PROCESS#' + process UUID
therapy_type: string -> 'individual' | 'couple' | 'family' | 'child'
therapist: string -> USER UUID
patients: string[] -> PATIENT UUIDs
is_first_time: boolean
consultation_reason: string
goals: string
status: string -> 'active' | 'discharged' | 'interrupted' | 'cancelled'
created_at: datetime
updated_at: datetime
```

### Índices

| Índice | Partition Key | Sort Key |
|---|---|---|
| Primary Key | Process UUID | `THERAPEUTIC_PROCESS` |
| GSI1 | `THERAPEUTIC_PROCESS` | `THERAPEUTIC_PROCESS#<processUUID>` |
| GSI3 | `THERAPIST#<therapistUUID>` | `THERAPEUTIC_PROCESS#<processUUID>` |

Esta entidad no utiliza `GSI2`.

### Relaciones

Cada proceso terapéutico tendrá:

- Exactamente un terapeuta.
- Exactamente un tipo de terapia.
- Uno o más pacientes.
- Cero o más registros de sesión.
- Cero o más tareas relacionadas mediante sus registros de sesión.

### Reglas

- Cada proceso terapéutico tendrá un identificador UUID único.
- El terapeuta deberá existir como item `USER`.
- El usuario relacionado como terapeuta deberá tener el rol `therapist`.
- Todos los pacientes relacionados deberán existir como items `PATIENT`.
- El atributo `therapy_type` deberá contener un identificador válido del catálogo JSON del BAAS.
- No se almacenarán UUID de tipos de terapia.
- No se almacenarán nombres ni iconos de tipos de terapia.
- El atributo `patients` almacenará únicamente los UUID de los pacientes relacionados.
- No se permitirán UUID de pacientes duplicados dentro del mismo proceso terapéutico.
- La cantidad de pacientes deberá respetar las reglas del tipo de terapia.
- No se almacenarán relaciones con clínicas.
- Los registros de sesión y tareas no se almacenarán como arrays dentro del proceso terapéutico.
- La relación con los registros de sesión se resolverá mediante `GSI2` de los items `RECORD`.
- La relación con las tareas se resolverá mediante los registros de sesión correspondientes.
- Al modificar el terapeuta deberá actualizarse `gsi3pk`.
- Al modificar los pacientes deberán actualizarse los items de relación `Patient Therapeutic Processes`.
- Los cambios en las relaciones de pacientes deberán mantener consistencia entre el proceso terapéutico y sus items de relación.
- Los estatus deberán respetar los valores definidos en este documento.

### Cantidad de pacientes por tipo de terapia

| Tipo de terapia | Identificador | Cantidad |
|---|---|---|
| Individual | `individual` | Exactamente 1 |
| Pareja | `couple` | Exactamente 2 |
| Familiar | `family` | Mínimo 2 |
| Infantil | `child` | Exactamente 1, menor de 18 años |

Las reglas funcionales adicionales estarán definidas en `docs/DEFINITIONS.md`.

---

## 6. Patient Therapeutic Processes

Representa la relación entre un paciente y un proceso terapéutico.

Permite consultar todos los procesos terapéuticos en los que participa un paciente sin utilizar operaciones `Scan`.

### Estructura

```text
pk: string -> 'PATIENT#' + patient UUID
sk: string -> 'THERAPEUTIC_PROCESS#' + process UUID
created_at: datetime
updated_at: datetime
```

### Índices

| Índice | Partition Key | Sort Key |
|---|---|---|
| Primary Key | `PATIENT#<patientUUID>` | `THERAPEUTIC_PROCESS#<processUUID>` |

Esta entidad no utiliza índices secundarios globales.

### Ejemplo

Un paciente participa en un proceso individual y en un proceso de pareja.

```text
pk: PATIENT#patient-uuid
sk: THERAPEUTIC_PROCESS#individual-process-uuid
```

```text
pk: PATIENT#patient-uuid
sk: THERAPEUTIC_PROCESS#couple-process-uuid
```

Cada item representa una relación independiente.

### Reglas

- Cada relación deberá corresponder a un paciente existente.
- Cada relación deberá corresponder a un proceso terapéutico existente.
- Deberá existir un item de relación por cada paciente relacionado con un proceso terapéutico.
- La combinación de `pk` y `sk` impedirá duplicar la misma relación.
- La creación de un proceso terapéutico deberá generar los items de relación correspondientes.
- Al agregar un paciente a un proceso terapéutico deberá crearse su item de relación.
- Al retirar un paciente de un proceso terapéutico deberá eliminarse su item de relación.
- La eliminación de un proceso terapéutico, cuando esté permitida, deberá eliminar sus items de relación.
- Eliminar una relación no deberá eliminar el registro del paciente.
- Eliminar una relación no deberá eliminar otros procesos terapéuticos del paciente.
- Los items de relación deberán mantenerse consistentes con el atributo `patients` del proceso terapéutico.
- Las escrituras que modifiquen simultáneamente el proceso terapéutico y sus relaciones deberán garantizar consistencia mediante operaciones transaccionales cuando corresponda.

### Consultas

Las consultas de procesos terapéuticos por paciente se realizarán mediante `Query` sobre la tabla principal:

```text
pk = 'PATIENT#' + patient UUID
```

Se utilizará el prefijo:

```text
begins_with(sk, 'THERAPEUTIC_PROCESS#')
```

Los UUID de los procesos terapéuticos se obtendrán de los valores de `sk`.

Los procesos terapéuticos relacionados se recuperarán mediante `BatchGetItem`.

---

## 7. Records

Representa los registros de sesión correspondientes a un proceso terapéutico.

### Estructura

```text
pk: string -> uuid
sk: string -> 'RECORD'
gsi1pk: string -> 'RECORD'
gsi1sk: string -> 'RECORD#' + record UUID
gsi2pk: string -> 'THERAPEUTIC_PROCESS#' + therapeutic_process UUID
gsi2sk: string -> 'RECORD#' + record UUID
session_date: datetime
attendance: string -> 'attended' | 'cancelled' | 'late' | 'absent'
resume: string | null
tools: string | null
therapeutic_process: string -> THERAPEUTIC_PROCESS UUID
created_at: datetime
updated_at: datetime
```

### Índices

| Índice | Partition Key | Sort Key |
|---|---|---|
| Primary Key | Record UUID | `RECORD` |
| GSI1 | `RECORD` | `RECORD#<recordUUID>` |
| GSI2 | `THERAPEUTIC_PROCESS#<processUUID>` | `RECORD#<recordUUID>` |

Esta entidad no utiliza `GSI3`.

### Reglas

- Cada registro de sesión tendrá un identificador UUID único.
- Cada registro pertenecerá a un único proceso terapéutico.
- El proceso terapéutico relacionado deberá existir.
- Un proceso terapéutico podrá tener múltiples registros de sesión.
- Un registro de sesión podrá tener cero o más tareas relacionadas.
- Las tareas no se almacenarán como arrays dentro del registro.
- El atributo `attendance` deberá respetar los valores definidos en este documento.
- `resume` podrá ser `null`.
- `tools` podrá ser `null`.
- No se almacenará directamente el terapeuta en el registro de sesión.
- No se almacenarán directamente los pacientes en el registro de sesión.
- No se almacenará directamente el tipo de terapia en el registro de sesión.
- La información del terapeuta, pacientes y tipo de terapia se resolverá mediante el proceso terapéutico correspondiente.
- Los permisos de acceso estarán determinados por el proceso terapéutico relacionado.
- El atributo `therapeutic_process` deberá mantenerse consistente con `gsi2pk`.

### Consultas

Para obtener todos los registros de sesión de un proceso terapéutico se utilizará `Query GSI2`:

```text
gsi2pk = 'THERAPEUTIC_PROCESS#' + process UUID
```

Con el prefijo:

```text
begins_with(gsi2sk, 'RECORD#')
```

---

## 8. HomeWorks

Representa las tareas terapéuticas asignadas durante una sesión.

### Estructura

```text
pk: string -> uuid
sk: string -> 'HOME_WORK'
gsi1pk: string -> 'HOME_WORK'
gsi1sk: string -> 'HOME_WORK#' + homework UUID
gsi2pk: string -> 'RECORD#' + record UUID
gsi2sk: string -> 'HOME_WORK#' + homework UUID
description: string
record: string -> RECORD UUID
therapeutic_process: string -> THERAPEUTIC_PROCESS UUID, obtenido del registro de sesión
created_at: datetime
updated_at: datetime
```

### Índices

| Índice | Partition Key | Sort Key |
|---|---|---|
| Primary Key | Homework UUID | `HOME_WORK` |
| GSI1 | `HOME_WORK` | `HOME_WORK#<homeworkUUID>` |
| GSI2 | `RECORD#<recordUUID>` | `HOME_WORK#<homeworkUUID>` |

Esta entidad no utiliza `GSI3`.

### Reglas

- Cada tarea tendrá un identificador UUID único.
- Cada tarea pertenecerá a un único registro de sesión.
- El registro de sesión relacionado deberá existir.
- Un registro de sesión podrá tener múltiples tareas.
- La asignación de tareas será opcional.
- El BAAS obtendrá `therapeutic_process` del registro indicado en `record` al crear la tarea.
- El identificador del proceso terapéutico se almacenará en el mismo item `HOME_WORK`.
- El atributo `therapeutic_process` no deberá recibirse en el request de creación.
- Los atributos `record` y `therapeutic_process` serán inmutables.
- No se permitirá modificar estas relaciones mediante PATCH.
- El atributo `therapeutic_process` deberá coincidir con el proceso terapéutico al que pertenece el registro de sesión.
- Las respuestas de creación, consulta, listado y actualización incluirán `therapeutic_process`.
- Los items anteriores podrán no tener `therapeutic_process`; en ese caso, las respuestas lo resolverán desde su registro de sesión sin modificar automáticamente los datos existentes.
- Los permisos de acceso estarán determinados por el proceso terapéutico correspondiente.
- No se añadirán índices ni nuevos tipos de items para almacenar estas relaciones.

### Consultas

Para obtener todas las tareas de un registro de sesión se utilizará `Query GSI2`:

```text
gsi2pk = 'RECORD#' + record UUID
```

Con el prefijo:

```text
begins_with(gsi2sk, 'HOME_WORK#')
```

Para obtener todas las tareas de un proceso terapéutico:

1. Consultar los registros de sesión del proceso terapéutico mediante `Query GSI2`.
2. Consultar las tareas relacionadas con cada registro mediante `Query GSI2`.
3. Consolidar los resultados.

No se utilizarán operaciones `Scan`.

---

## 9. Catalogs

Los catálogos representan valores permitidos para determinados atributos de las entidades.

No serán entidades persistentes independientes de DynamoDB.

El BAAS deberá validar los valores permitidos y el MFE deberá respetar los contratos correspondientes.

Los valores deberán almacenarse exactamente como se encuentran definidos en este documento.

### Estado civil

```javascript
const MARITAL_STATUS = [
  'Soltero',
  'Casado',
  'En una relación',
  'Viudo'
]
```

### Escolaridad

```javascript
const EDUCATIONAL_LEVEL = [
  'Kinder',
  'Primaria',
  'Secundaria',
  'Preparatoria',
  'Universidad',
  'Maestría',
  'Sin estudios'
]
```

### Género

```javascript
const GENDER = [
  'Masculino',
  'Femenino'
]
```

### Roles

```javascript
const USER_ROLE = [
  'admin',
  'therapist'
]
```

### Estatus

```javascript
const STATUS = [
  'active',
  'inactive'
]
```

### Estatus de proceso terapéutico

```javascript
const THERAPEUTIC_PROCESS_STATUS = [
  'active',
  'discharged',
  'interrupted',
  'cancelled'
]
```

### Estatus de sesión

```javascript
const RECORD_STATUS = [
  'attended',
  'cancelled',
  'late',
  'absent'
]
```

### Tipos de terapia

Los identificadores permitidos serán los definidos en `therapy-types.json`.

Catálogo inicial:

```javascript
const THERAPY_TYPE = [
  'individual',
  'couple',
  'family',
  'child'
]
```

Esta representación es únicamente documental.

No deberá implementarse una constante independiente que duplique los identificadores definidos en el archivo JSON.

### Reglas de catálogos

- Los roles deberán almacenarse en inglés y minúsculas.
- Los estatus deberán almacenarse en inglés y minúsculas.
- Los identificadores de tipos de terapia deberán almacenarse en inglés y minúsculas.
- Los valores de género, escolaridad y estado civil deberán conservarse exactamente como se encuentran definidos en español.
- El MFE podrá representar visualmente las etiquetas correspondientes en español.
- Las etiquetas visuales no deberán sustituir los valores definidos para persistencia.
- No se deberán almacenar traducciones de roles, estatus ni identificadores de tipos de terapia.
- Los tipos de terapia deberán obtenerse exclusivamente desde la configuración JSON del BAAS.

---

## 10. Distribución de índices

### GSI1 — Listados globales

Permite consultar todos los registros correspondientes a un tipo de entidad.

| Entidad | gsi1pk | gsi1sk |
|---|---|---|
| Users | `USER` | `USER#<userUUID>` |
| Patients | `PATIENT` | `PATIENT#<patientUUID>` |
| Therapeutic Processes | `THERAPEUTIC_PROCESS` | `THERAPEUTIC_PROCESS#<processUUID>` |
| Records | `RECORD` | `RECORD#<recordUUID>` |
| HomeWorks | `HOME_WORK` | `HOME_WORK#<homeworkUUID>` |

### GSI2 — Relaciones entre entidades

Permite consultar registros relacionados con otras entidades.

| Entidad | gsi2pk | gsi2sk |
|---|---|---|
| Records | `THERAPEUTIC_PROCESS#<processUUID>` | `RECORD#<recordUUID>` |
| HomeWorks | `RECORD#<recordUUID>` | `HOME_WORK#<homeworkUUID>` |

### GSI3 — Consultas adicionales

Permite consultar usuarios por correo electrónico y procesos terapéuticos por terapeuta.

| Entidad | gsi3pk | gsi3sk |
|---|---|---|
| Users | `EMAIL#<normalizedEmail>` | `USER#<userUUID>` |
| Therapeutic Processes | `THERAPIST#<therapistUUID>` | `THERAPEUTIC_PROCESS#<processUUID>` |

### Tabla principal — Relaciones entre pacientes y procesos

| Entidad | pk | sk |
|---|---|---|
| Patient Therapeutic Processes | `PATIENT#<patientUUID>` | `THERAPEUTIC_PROCESS#<processUUID>` |

### Reglas

- Los tres índices físicos serán compartidos por las entidades correspondientes.
- No se crearán índices físicos independientes por entidad.
- No se utilizarán patrones de claves relacionados con clínicas.
- No se utilizarán patrones de claves relacionados con tipos de terapia.
- Los atributos correspondientes a índices que no apliquen deberán omitirse.
- Los atributos utilizados para los índices deberán actualizarse cuando cambien las relaciones correspondientes.
- Las consultas mediante GSI tendrán consistencia eventual.

---

## 11. Patrones de acceso

Las consultas deberán respetar los endpoints definidos en `docs/baas-vera-balance-dashboard.yml`.

### Patrones generales

| Consulta | Operación |
|---|---|
| Obtener entidad por ID | GetItem `pk + sk` |
| Obtener todos los usuarios | Query GSI1 |
| Obtener usuario por correo electrónico | Query GSI3 |
| Obtener todos los pacientes | Query GSI1 |
| Obtener pacientes de un terapeuta | Query GSI3 de Therapeutic Processes + BatchGetItem |
| Obtener todos los procesos terapéuticos | Query GSI1 |
| Obtener procesos terapéuticos por terapeuta | Query GSI3 |
| Obtener procesos terapéuticos por paciente | Query tabla principal + BatchGetItem |
| Obtener pacientes de un proceso terapéutico | GetItem del proceso + BatchGetItem |
| Obtener todos los registros de sesión | Query GSI1 |
| Obtener registros por proceso terapéutico | Query GSI2 |
| Obtener todos los registros de un terapeuta | Query GSI3 de Therapeutic Processes + Query GSI2 |
| Obtener todas las tareas | Query GSI1 |
| Obtener tareas por registro | Query GSI2 |
| Obtener tareas por proceso terapéutico | Query GSI2 de Records + Query GSI2 de HomeWorks |
| Obtener tareas de un terapeuta | Query GSI3 de Therapeutic Processes + Query GSI2 de Records + Query GSI2 de HomeWorks |
| Obtener entidades relacionadas por UUID | BatchGetItem |
| Obtener tipos de terapia | Lectura de configuración JSON del BAAS |

Los patrones de acceso no autorizan la creación de endpoints adicionales que no estén definidos en OpenAPI.

### 11.1 Obtener todos los usuarios

```text
Index: GSI1

gsi1pk = 'USER'
```

### 11.2 Obtener usuario por correo electrónico

```text
Index: GSI3

gsi3pk = 'EMAIL#' + normalized email
```

### 11.3 Obtener todos los pacientes

```text
Index: GSI1

gsi1pk = 'PATIENT'
```

### 11.4 Obtener todos los procesos terapéuticos

```text
Index: GSI1

gsi1pk = 'THERAPEUTIC_PROCESS'
```

### 11.5 Obtener procesos terapéuticos de un terapeuta

```text
Index: GSI3

gsi3pk = 'THERAPIST#' + therapist UUID
```

### 11.6 Obtener pacientes de un terapeuta

1. Consultar los procesos terapéuticos del terapeuta mediante `Query GSI3`.
2. Obtener los UUID almacenados en el atributo `patients` de cada proceso terapéutico.
3. Eliminar los UUID duplicados.
4. Recuperar los pacientes mediante `BatchGetItem`.
5. Devolver los pacientes correspondientes.

No se deberán devolver pacientes duplicados cuando participen en múltiples procesos terapéuticos del mismo terapeuta.

### 11.7 Obtener procesos terapéuticos de un paciente

```text
Table: Primary Key

pk = 'PATIENT#' + patient UUID

begins_with(sk, 'THERAPEUTIC_PROCESS#')
```

Los procesos terapéuticos se recuperarán mediante `BatchGetItem` utilizando los UUID obtenidos de los items de relación.

### 11.8 Obtener pacientes de un proceso terapéutico

1. Obtener el proceso terapéutico mediante `GetItem`.
2. Obtener los UUID del atributo `patients`.
3. Recuperar los pacientes mediante `BatchGetItem`.

### 11.9 Obtener registros de un proceso terapéutico

```text
Index: GSI2

gsi2pk = 'THERAPEUTIC_PROCESS#' + process UUID

begins_with(gsi2sk, 'RECORD#')
```

### 11.10 Obtener tareas de un registro de sesión

```text
Index: GSI2

gsi2pk = 'RECORD#' + record UUID

begins_with(gsi2sk, 'HOME_WORK#')
```

### 11.11 Obtener tareas de un proceso terapéutico

1. Consultar los registros de sesión relacionados mediante `Query GSI2`.
2. Obtener los UUID de los registros de sesión.
3. Consultar las tareas correspondientes a cada registro mediante `Query GSI2`.
4. Consolidar los resultados.

### 11.12 Obtener tipos de terapia

Los tipos de terapia se obtendrán directamente desde:

`therapy-types.json`

No se realizará ninguna operación contra DynamoDB.

---

## 12. Autorización y acceso a la información

La autorización será responsabilidad del BAAS.

DynamoDB almacenará las relaciones necesarias para que el BAAS pueda determinar los permisos de acceso.

### Administrador

El administrador podrá consultar globalmente las entidades del sistema, respetando las restricciones particulares de cada operación.

Los listados globales deberán utilizar `GSI1`.

### Terapeuta

El terapeuta podrá consultar exclusivamente la información relacionada con sus procesos terapéuticos, considerando las reglas de registro de pacientes definidas en `docs/DEFINITIONS.md`.

La relación entre un terapeuta y un paciente se determinará mediante los procesos terapéuticos.

### Validación de acceso a procesos terapéuticos

1. Obtener el proceso terapéutico mediante `GetItem`.
2. Verificar el atributo `therapist`.
3. Comparar el UUID del terapeuta asignado con el UUID del usuario autenticado.

### Validación de acceso a pacientes

1. Consultar las relaciones del paciente mediante `Query` sobre la tabla principal.
2. Obtener los procesos terapéuticos relacionados mediante `BatchGetItem`.
3. Verificar si alguno de los procesos terapéuticos está asignado al terapeuta autenticado.
4. Aplicar las reglas funcionales de autorización correspondientes.

La autorización de pacientes recién registrados que todavía no estén relacionados con un proceso terapéutico deberá resolverse según el flujo funcional aprobado.

### Validación de acceso a registros de sesión

1. Obtener el registro mediante `GetItem`.
2. Obtener el proceso terapéutico indicado en `therapeutic_process`.
3. Verificar el terapeuta asignado al proceso terapéutico.
4. Aplicar los permisos correspondientes al usuario autenticado.

### Validación de acceso a tareas

1. Obtener la tarea mediante `GetItem`.
2. Obtener el proceso terapéutico correspondiente.
3. Si la tarea no contiene `therapeutic_process`, resolverlo mediante el registro de sesión.
4. Verificar el terapeuta asignado al proceso terapéutico.
5. Aplicar los permisos correspondientes al usuario autenticado.

### Reglas

- No se utilizarán relaciones con clínicas para determinar permisos.
- No se utilizarán identificadores de clínicas como parte de las consultas.
- No se almacenarán permisos redundantes dentro de pacientes, registros de sesión o tareas.
- No se deberá confiar exclusivamente en resultados de índices con consistencia eventual para decisiones críticas de autorización.
- Las validaciones de acceso deberán realizarse utilizando las relaciones persistidas correspondientes.
- El acceso deberá denegarse cuando no pueda verificarse la relación requerida.

---

## 13. Modelo de relaciones

```text
USER (therapist)
    │
    │ 1:N
    ▼
THERAPEUTIC_PROCESS ◄──── THERAPY_TYPE
    │                     JSON Configuration
    │
    ├── PATIENT_THERAPEUTIC_PROCESS
    │           │
    │           └── PATIENT
    │
    └── RECORD
          │
          └── HOME_WORK
```

### Relaciones

| Entidad origen | Entidad destino | Cardinalidad |
|---|---|---|
| User (therapist) | Therapeutic Process | 1:N |
| Patient | Therapeutic Process | N:M |
| Therapy Type | Therapeutic Process | 1:N |
| Therapeutic Process | Record | 1:N |
| Record | HomeWork | 1:N |
| Therapeutic Process | HomeWork | 1:N mediante Records |

### Reglas de consistencia

- El proceso terapéutico será la entidad central del sistema.
- Cada proceso terapéutico tendrá exactamente un terapeuta.
- Cada proceso terapéutico tendrá exactamente un tipo de terapia.
- Cada proceso terapéutico tendrá uno o más pacientes.
- Cada paciente podrá participar en múltiples procesos terapéuticos.
- Cada registro de sesión pertenecerá a un único proceso terapéutico.
- Cada tarea pertenecerá a un único registro de sesión.
- Cada tarea almacenará el identificador del proceso terapéutico correspondiente.
- Las relaciones entre pacientes y procesos terapéuticos deberán mantenerse consistentes.
- No se deberán generar referencias hacia entidades inexistentes.
- No se deberán generar relaciones duplicadas.
- No se deberán generar items huérfanos.
- Las operaciones de eliminación deberán respetar las reglas funcionales y los contratos HTTP correspondientes.
- No se deberán ejecutar eliminaciones en cascada que no estén expresamente documentadas.

---

## 14. Reglas de operación con DynamoDB

### Operaciones permitidas

Se utilizarán las operaciones de DynamoDB necesarias para satisfacer los patrones de acceso documentados:

- `GetItem`
- `PutItem`
- `UpdateItem`
- `DeleteItem`
- `Query`
- `BatchGetItem`
- `TransactWriteItems`

No se deberán utilizar operaciones `Scan` bajo ninguna circunstancia.

### Paginación

Las consultas de listado deberán procesar `LastEvaluatedKey` cuando DynamoDB devuelva resultados paginados.

No se deberá asumir que una única operación `Query` devuelve todos los registros existentes.

La implementación deberá respetar los contratos de paginación definidos en OpenAPI cuando corresponda.

### BatchGetItem

Las consultas de múltiples entidades relacionadas deberán utilizar `BatchGetItem` cuando corresponda.

Se deberá:

- Eliminar identificadores duplicados antes de realizar la consulta.
- Respetar el límite máximo de 100 items por operación.
- Dividir las consultas en bloques cuando sea necesario.
- Procesar `UnprocessedKeys` mediante reintentos controlados.
- No asumir que DynamoDB devuelve los resultados en el mismo orden solicitado.
- Validar la existencia de las entidades cuando sea necesario para garantizar la consistencia de una operación.

### Consistencia

Las consultas mediante GSI tendrán consistencia eventual.

Cuando una operación requiera verificar información actualizada para garantizar la integridad o autorización, deberá utilizarse una lectura consistente sobre la tabla principal cuando corresponda.

### Escrituras

- Las operaciones de creación deberán evitar sobrescribir entidades existentes.
- Las operaciones de actualización deberán evitar recrear entidades eliminadas.
- Las operaciones que modifiquen múltiples items relacionados deberán utilizar escrituras transaccionales cuando sea necesario garantizar atomicidad.
- Las operaciones transaccionales deberán respetar los límites establecidos por DynamoDB.
- No se deberán realizar escrituras adicionales que no estén justificadas por los patrones de acceso documentados.
- Los atributos `created_at` y `updated_at` deberán mantenerse consistentes con las operaciones realizadas.

---

## 15. Restricciones de persistencia

No se deberán crear por iniciativa propia:

- Tablas adicionales.
- Índices secundarios adicionales.
- Nuevos tipos de items.
- Nuevos patrones de claves.
- Lookups auxiliares.
- Estructuras adicionales de unicidad.
- Duplicaciones de información no documentadas.
- Entidades destinadas a la administración de clínicas.
- Entidades destinadas a la administración de organizaciones.
- Entidades destinadas a la persistencia de tipos de terapia.
- Relaciones destinadas a implementar multi-tenancy.
- Persistencia adicional para sesiones o tokens.

Si una funcionalidad requiere modificar el modelo de persistencia:

1. Identificar el requisito afectado.
2. Explicar la limitación del modelo actual.
3. Presentar las alternativas técnicas.
4. Solicitar autorización antes de implementar una alternativa.
5. No modificar este documento sin autorización explícita.

---

## 16. Fuentes de verdad

| Documento | Responsabilidad |
|---|---|
| `docs/DB.md` | Modelo de persistencia, claves, índices y patrones de acceso. |
| `docs/DEFINITIONS.md` | Reglas funcionales y relaciones de negocio. |
| `docs/baas-vera-balance-dashboard.yml` | Contratos HTTP. |
| `docs/PROJECT_ARCHITECTURE.md` | Arquitectura tecnológica del proyecto. |
| `docs/ARCHITECTURE_GUIDELINES.md` | Convenciones y restricciones arquitectónicas. |
| `therapy-types.json` | Catálogo de tipos de terapia del BAAS. |

El modelo de persistencia deberá mantenerse consistente con las definiciones funcionales y los contratos HTTP.

Vera Balance Dashboard utilizará una única tabla de DynamoDB bajo Single Table Design, sin arquitectura multi-tenant y sin operaciones `Scan`.