# DEFINICIONES FUNCIONALES — VERA BALANCE

## 1. Objetivo

Definir las reglas funcionales y los flujos principales de Vera Balance Dashboard para su primera versión operativa (MVP).

Vera Balance Dashboard es un sistema de gestión y seguimiento terapéutico de uso interno y exclusivo para Vera Balance.

El sistema no será una plataforma SaaS comercial ni implementará una arquitectura multi-tenant.

El sistema permitirá administrar usuarios, terapeutas, pacientes, procesos terapéuticos, registros de sesiones y tareas.

El **proceso terapéutico será el núcleo central de la aplicación**, relacionando pacientes, terapeutas, tipos de terapia, sesiones y tareas.

Toda la información registrada en el sistema pertenecerá a Vera Balance.

No será necesario registrar, administrar ni relacionar clínicas con las entidades del sistema.

Durante la etapa inicial de desarrollo se priorizará la implementación funcional del BAAS y MFE, la persistencia, las reglas de negocio y la integración entre ambas aplicaciones.

---

## 2. Roles de usuario

El sistema contará exclusivamente con los siguientes roles:

- `admin`
- `therapist`

### 2.1 Administrador (`admin`)

Representa a un usuario administrativo de Vera Balance.

### 2.2 Terapeuta (`therapist`)

Representa a un profesional encargado de realizar y dar seguimiento a los procesos terapéuticos.

Los usuarios con este rol podrán relacionarse con procesos terapéuticos.

### 2.3 Reglas generales

- Cada usuario tendrá un único rol.
- Los roles deberán almacenarse en inglés y minúsculas.
- El rol `therapist` permitirá identificar a los usuarios que pueden relacionarse con procesos terapéuticos.
- Los roles forman parte del modelo funcional de usuarios.
- Los roles no determinarán restricciones de acceso a los endpoints durante la etapa inicial de desarrollo.
- Las operaciones HTTP deberán ejecutarse sin requerir tokens de acceso ni validaciones de permisos por usuario.
- No se deberán implementar restricciones de acceso basadas en el usuario que realiza la solicitud.
- Las validaciones de negocio y la integridad de las relaciones deberán mantenerse.
- Los endpoints sin protección deberán utilizarse exclusivamente en un entorno de desarrollo aislado y con información ficticia.

---

## 3. Flujo principal de trabajo

El flujo parte de que ya existe un terapeuta registrado en el sistema.

### Paso 1. Crear paciente

Se registra un paciente con su información personal y los datos adicionales que correspondan.

La información del tutor o de la pareja se solicitará según las reglas definidas para el tipo de terapia.

Si el paciente ya existe en el sistema, deberá reutilizarse su registro para relacionarlo con un nuevo proceso terapéutico.

### Paso 2. Crear proceso terapéutico

Se crea un proceso terapéutico en el que se relacionan:

- Un tipo de terapia disponible en el catálogo del sistema.
- Un terapeuta.
- Uno o más pacientes, según el tipo de terapia.

### Paso 3. Registrar sesiones

Una vez creado el proceso terapéutico, se podrán generar registros de sesión (`records`).

Estos registros podrán elaborarse durante la sesión o al finalizarla.

Cada registro pertenecerá a un proceso terapéutico.

### Paso 4. Registrar tareas

A cada registro de sesión se le podrán asignar tareas (`homeworks`).

Las tareas serán opcionales.

Una sesión podrá registrarse sin tareas asignadas.

### Flujo resumido

```text
Paciente(s)
    │
    ▼
Proceso terapéutico
    ├── Tipo de terapia
    ├── Terapeuta
    ├── Paciente(s)
    │
    └── Registros de sesión
            │
            └── Tareas (opcionales)
```

---

## 4. Tipos de terapia

Los tipos de terapia representan las modalidades de atención terapéutica disponibles en Vera Balance.

Los tipos de terapia serán administrados mediante un catálogo estático definido en un archivo JSON de configuración dentro del BAAS.

El catálogo no será una entidad persistente de DynamoDB.

No existirán operaciones de creación, actualización o eliminación de tipos de terapia mediante la API.

El BAAS será la única fuente de verdad del catálogo de tipos de terapia.

### 4.1 Configuración del catálogo

El catálogo estará definido en un archivo denominado `therapy-types.json`.

Cada tipo de terapia estará compuesto por:

- `id`: identificador único y permanente del tipo de terapia.
- `name`: nombre del tipo de terapia.
- `icon`: nombre del icono asociado al tipo de terapia.

Los identificadores estarán definidos en inglés y comenzarán con minúsculas.

Los nombres estarán definidos en español.

Los iconos corresponderán a los nombres de los componentes de Ant Design utilizados por el MFE.

El catálogo inicial estará compuesto por:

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

### 4.2 Reglas generales del catálogo

- Los tipos de terapia estarán definidos directamente en el BAAS.
- Los tipos de terapia no se almacenarán en DynamoDB.
- No se generarán UUID para los tipos de terapia.
- Cada tipo de terapia tendrá un identificador único, estático y permanente.
- Los identificadores no deberán modificarse mientras existan procesos terapéuticos relacionados con ellos.
- Los nombres e iconos podrán modificarse mediante la configuración del BAAS sin modificar los identificadores.
- El MFE deberá obtener el catálogo mediante el endpoint `GET /therapy-types`.
- El endpoint devolverá los tipos de terapia directamente desde la configuración del BAAS.
- No se realizarán consultas a DynamoDB para obtener los tipos de terapia.
- El MFE no deberá mantener un catálogo independiente de tipos de terapia.
- El MFE será responsable de representar visualmente el icono indicado por el BAAS.
- Los procesos terapéuticos almacenarán únicamente el identificador del tipo de terapia correspondiente.
- El BAAS deberá validar que el identificador del tipo de terapia exista en el catálogo antes de crear o actualizar un proceso terapéutico.
- No se permitirá eliminar un tipo de terapia de la configuración sin considerar los procesos terapéuticos existentes relacionados con él.
- Agregar un tipo de terapia al catálogo requerirá definir sus reglas funcionales correspondientes.

### 4.3 Terapia individual

**Identificador:** `individual`

La terapia individual contempla **un solo paciente por proceso terapéutico**.

Reglas:

- Se relaciona un único paciente con el proceso terapéutico.
- Si el paciente es menor de 18 años, se habilita la información de su tutor.
- Si el paciente tiene pareja, se podrá registrar su información mediante `partner_data`.
- La información de pareja es opcional.
- Registrar `partner_data` no implica crear otro paciente.
- El proceso terapéutico tendrá un solo terapeuta.

### 4.4 Terapia de pareja

**Identificador:** `couple`

La terapia de pareja contempla **exactamente dos pacientes independientes por proceso terapéutico**.

Reglas:

- Se registran o reutilizan dos pacientes independientes.
- Ambos pacientes se asignan al mismo proceso terapéutico.
- Cada paciente conserva su propio registro e información personal.
- No se habilita `partner_data` para representar a la otra persona.
- La pareja se representa mediante la relación de ambos pacientes con el proceso terapéutico.
- No se permitirá relacionar dos veces al mismo paciente dentro del proceso.
- El proceso terapéutico tendrá un solo terapeuta.

### 4.5 Terapia familiar

**Identificador:** `family`

La terapia familiar contempla **dos o más pacientes independientes por proceso terapéutico**.

Reglas:

- Se registran o reutilizan al menos dos pacientes.
- Todos los participantes se relacionan con el mismo proceso terapéutico.
- Cada paciente conserva su propio registro e información personal.
- Si un paciente tiene pareja, se podrá registrar opcionalmente su información en `partner_data`.
- Si no corresponde registrar información de pareja, `partner_data` permanecerá vacío.
- Si alguno de los pacientes es menor de 18 años, se habilita la información de su tutor.
- No se permitirá relacionar más de una vez al mismo paciente dentro del proceso.
- El proceso terapéutico tendrá un solo terapeuta.

### 4.6 Terapia infantil

**Identificador:** `child`

La terapia infantil contempla **un solo paciente menor de 18 años por proceso terapéutico**.

Reglas:

- Solo podrá seleccionarse para pacientes menores de 18 años.
- Se relaciona un único paciente con el proceso terapéutico.
- La información del tutor será obligatoria.
- No se habilitará `partner_data`.
- El teléfono de contacto corresponderá al tutor.
- El menor no registrará un número telefónico propio.
- El proceso terapéutico tendrá un solo terapeuta.

---

## 5. Información de pareja (`partner_data`)

`partner_data` representa información complementaria de la pareja de un paciente.

No representa una relación automática con otro paciente registrado en el sistema.

### 5.1 Estructura

La información estará compuesta por:

- `name`: nombre de la pareja.
- `relationship_time`: tiempo de relación.
- `occupation`: ocupación.

### 5.2 Reglas por tipo de terapia

| Tipo de terapia | `partner_data` |
|---|---|
| Individual | Opcional |
| Pareja | No aplica |
| Familiar | Opcional para cada paciente |
| Infantil | No aplica |

### 5.3 Reglas generales

- `partner_data` podrá ser `null` cuando no corresponda.
- Registrar esta información no creará otro paciente.
- En terapia de pareja se relacionarán dos pacientes independientes.
- El formulario deberá habilitar u ocultar estos campos según el tipo de terapia.
- Los datos de pareja no deberán confundirse con los pacientes vinculados al proceso terapéutico.
- La información de pareja pertenece al registro del paciente, no al proceso terapéutico.
- La participación de un paciente en un proceso donde no aplique `partner_data` no deberá eliminar automáticamente la información previamente registrada en su expediente.

---

## 6. Información del tutor

La información del tutor se utilizará cuando corresponda registrar a un paciente menor de edad.

### 6.1 Estructura

- `name`: nombre del tutor.
- `phone_number`: teléfono del tutor.
- `relationship`: parentesco o relación con el paciente.

### 6.2 Reglas

- En terapia individual, se habilitará cuando el paciente sea menor de 18 años.
- En terapia familiar, se habilitará para cada participante menor de 18 años.
- En terapia infantil, será obligatoria.
- En terapia infantil, el teléfono de contacto del paciente será el del tutor.
- La información del tutor pertenece al registro del paciente, no al proceso terapéutico.

---

## 7. Pacientes

Un paciente representa a una persona registrada en Vera Balance.

Los pacientes serán entidades independientes de los terapeutas y de los procesos terapéuticos.

### 7.1 Reglas generales

- Cada paciente tendrá su propio registro.
- Cada paciente tendrá un identificador único.
- Un paciente podrá participar en múltiples procesos terapéuticos.
- Un paciente podrá estar relacionado con distintos tipos de terapia mediante sus procesos terapéuticos.
- Un paciente podrá participar en procesos terapéuticos con distintos terapeutas.
- La información de pareja y tutor se registrará cuando corresponda.
- En terapia de pareja y familiar, cada participante será un paciente independiente.
- La creación de un paciente no generará automáticamente un proceso terapéutico.
- No se deberá duplicar el registro de un paciente únicamente porque participe en un nuevo proceso terapéutico.
- El tipo de terapia no será una propiedad que determine de manera permanente la modalidad de atención del paciente.
- La relación entre un paciente y un terapeuta se establecerá mediante los procesos terapéuticos.

### 7.2 Consulta general de pacientes

El sistema permitirá consultar todos los pacientes registrados mediante:

`GET /patients`

La consulta deberá respetar el contrato HTTP definido en OpenAPI y los patrones de acceso documentados en `DB.md`.

### 7.3 Consulta de pacientes por terapeuta

El sistema permitirá consultar los pacientes relacionados con un terapeuta mediante:

`GET /patients/therapists/{therapistId}`

Reglas:

- La consulta pertenece al módulo Patients.
- El identificador del terapeuta se recibirá como parámetro de la ruta.
- El terapeuta deberá existir en el sistema y tener el rol `therapist`.
- Los pacientes relacionados se obtendrán mediante los procesos terapéuticos asignados al terapeuta.
- Un paciente relacionado con múltiples procesos del mismo terapeuta deberá aparecer una sola vez en el resultado.
- No se almacenará directamente el identificador del terapeuta dentro del paciente.
- No se crearán relaciones adicionales de persistencia para resolver esta consulta.
- La implementación deberá utilizar los patrones de acceso establecidos en `DB.md`.
- No se utilizarán operaciones `Scan`.

La consulta representa una búsqueda funcional por relación entre entidades.

---

## 8. Proceso terapéutico

El **proceso terapéutico es el núcleo central de Vera Balance Dashboard**.

Representa la relación terapéutica entre un terapeuta y uno o más pacientes bajo un tipo de terapia específico.

El proceso terapéutico permitirá centralizar el seguimiento, historial de sesiones y tareas correspondientes a la atención de sus participantes.

### 8.1 Relaciones

Cada proceso terapéutico:

- Tiene exactamente un tipo de terapia.
- Tiene exactamente un terapeuta.
- Tiene uno o más pacientes, dependiendo del tipo de terapia.
- Puede contener múltiples registros de sesión.
- Permite asociar tareas a sus registros de sesión.

El tipo de terapia estará relacionado mediante su identificador estático definido en el catálogo del BAAS.

### 8.2 Reglas

- Un paciente puede tener múltiples procesos terapéuticos.
- Un terapeuta puede tener múltiples procesos terapéuticos.
- Cada proceso terapéutico tendrá un único terapeuta asignado.
- El terapeuta asignado deberá existir en el sistema y tener el rol `therapist`.
- Todos los pacientes relacionados deberán existir en el sistema.
- La cantidad de pacientes dependerá del tipo de terapia.
- El tipo de terapia deberá existir en el catálogo definido en el BAAS.
- No se permitirá relacionar pacientes duplicados dentro de un mismo proceso terapéutico.
- Un proceso terapéutico deberá existir antes de registrar sesiones.
- Los registros de sesión deberán estar relacionados con un proceso terapéutico existente.
- Las tareas relacionadas con el proceso terapéutico deberán pertenecer a uno de sus registros de sesión.
- La relación de pacientes con los procesos terapéuticos deberá permitir que un mismo paciente participe en múltiples procesos sin duplicar su información personal.

### 8.3 Cantidad de pacientes por tipo de terapia

| Tipo de terapia | Identificador | Cantidad |
|---|---|---|
| Individual | `individual` | Exactamente 1 |
| Pareja | `couple` | Exactamente 2 |
| Familiar | `family` | Mínimo 2 |
| Infantil | `child` | Exactamente 1, menor de 18 años |

### 8.4 Estatus del proceso terapéutico

Los procesos terapéuticos podrán tener los siguientes estatus:

| Valor | Descripción |
|---|---|
| `active` | Proceso terapéutico activo. |
| `discharged` | Proceso terapéutico dado de alta. |
| `interrupted` | Proceso terapéutico interrumpido. |
| `cancelled` | Proceso terapéutico cancelado. |

Los valores de los estatus deberán mantenerse en inglés y minúsculas.

El MFE será responsable de representar visualmente sus etiquetas en español.

Las reglas de actualización del estatus deberán respetar los contratos HTTP definidos en OpenAPI.

---

## 9. Registros de sesión (`records`)

Los registros de sesión documentan la atención realizada dentro de un proceso terapéutico.

Cada registro representa una sesión correspondiente al seguimiento del proceso terapéutico.

### 9.1 Reglas

- Cada registro pertenece a un único proceso terapéutico.
- Un proceso terapéutico puede tener múltiples registros.
- Los registros pueden crearse durante o al finalizar la sesión.
- Cada registro podrá contener información de la sesión.
- Un registro puede tener cero o más tareas asociadas.
- No se podrán registrar sesiones para procesos terapéuticos inexistentes.
- La información del terapeuta, pacientes y tipo de terapia estará determinada por el proceso terapéutico correspondiente.

### 9.2 Estatus del registro de sesión

Los registros de sesión podrán tener los siguientes estatus:

| Valor | Descripción |
|---|---|
| `attended` | Sesión asistida. |
| `cancelled` | Sesión cancelada. |
| `late` | Sesión con retraso. |
| `absent` | Falta a la sesión. |

Los valores de los estatus deberán mantenerse en inglés y minúsculas.

El MFE será responsable de representar visualmente sus etiquetas en español.

---

## 10. Tareas (`homeworks`)

Las tareas representan actividades indicadas durante una sesión terapéutica.

### Reglas

- Cada tarea estará relacionada con un registro de sesión.
- Cada tarea guardará el ID del proceso terapéutico en `therapeutic_process`.
- El BAAS obtendrá el identificador del proceso terapéutico de la sesión indicada en `record`.
- El atributo `therapeutic_process` no se enviará en el request ni se podrá modificar mediante PATCH.
- Las respuestas de creación, consulta, listado y actualización incluirán `therapeutic_process`.
- Para tareas anteriores sin este atributo, se resolverá desde su sesión.
- Un registro podrá tener múltiples tareas.
- La asignación de tareas será opcional.
- Una sesión podrá finalizar sin tareas registradas.
- Las tareas deberán mantenerse asociadas a la sesión en la que fueron indicadas.
- No se podrán registrar tareas para registros de sesión inexistentes.
- El identificador del proceso terapéutico de una tarea deberá coincidir con el proceso terapéutico al que pertenece su registro de sesión.

---

## 11. Reglas generales del MVP

1. Vera Balance Dashboard será un sistema de uso interno y exclusivo para Vera Balance.
2. El sistema no implementará una arquitectura multi-tenant.
3. No existirán entidades ni relaciones destinadas a la administración de clínicas.
4. Los únicos roles disponibles serán `admin` y `therapist`.
5. El proceso terapéutico será el núcleo central de la aplicación.
6. Todo proceso terapéutico tendrá exactamente un terapeuta.
7. Un terapeuta podrá tener múltiples procesos terapéuticos.
8. Un paciente podrá participar en múltiples procesos terapéuticos.
9. Un paciente podrá participar en procesos terapéuticos con distintos terapeutas.
10. Todo proceso terapéutico tendrá exactamente un tipo de terapia.
11. Los tipos de terapia estarán definidos en un archivo JSON de configuración dentro del BAAS.
12. Los tipos de terapia no se almacenarán en DynamoDB.
13. Los tipos de terapia tendrán identificadores estáticos, únicos y permanentes.
14. El BAAS será la única fuente de verdad del catálogo de tipos de terapia.
15. El MFE deberá consumir el catálogo mediante la API.
16. La cantidad de pacientes dependerá del tipo de terapia.
17. En terapia de pareja y familiar, los participantes se registrarán como pacientes independientes.
18. Los pacientes existentes deberán reutilizarse cuando participen en nuevos procesos terapéuticos.
19. No se permitirá relacionar pacientes duplicados dentro de un mismo proceso terapéutico.
20. `partner_data` será opcional en terapia individual y familiar cuando corresponda.
21. `partner_data` no se utilizará en terapia de pareja ni infantil.
22. Los menores de edad deberán contar con la información de tutor cuando corresponda según las reglas del tipo de terapia.
23. La terapia infantil solo permitirá pacientes menores de 18 años.
24. Los registros de sesión siempre pertenecerán a un proceso terapéutico.
25. Las tareas siempre pertenecerán a un registro de sesión.
26. Las tareas estarán relacionadas con el proceso terapéutico mediante su registro de sesión.
27. Las tareas serán opcionales.
28. Los valores de los roles y estatus deberán mantenerse en inglés y minúsculas.
29. El MFE será responsable de presentar las etiquetas correspondientes en español.
30. Las funcionalidades del MVP deberán priorizar el flujo completo de atención terapéutica.
31. Las operaciones HTTP no requerirán tokens de acceso durante la etapa inicial de desarrollo.
32. Las operaciones HTTP no estarán condicionadas por el rol del usuario que realiza la solicitud.
33. Las validaciones de negocio deberán ejecutarse independientemente del usuario que realiza la solicitud.
34. Las consultas por terapeuta, paciente, proceso terapéutico o registro deberán representar relaciones funcionales entre entidades.
35. Todas las operaciones deberán respetar los contratos definidos en OpenAPI.
36. Todas las operaciones de persistencia deberán respetar las definiciones establecidas en `DB.md`.
37. La ausencia temporal de controles de acceso no elimina las validaciones de datos ni las reglas de integridad referencial.

---

## 12. Alcance funcional inicial

La primera versión funcional de Vera Balance deberá permitir:

- Administrar usuarios y terapeutas.
- Consultar el catálogo de tipos de terapia.
- Registrar y consultar pacientes.
- Actualizar la información de pacientes.
- Consultar pacientes relacionados con un terapeuta.
- Crear y administrar procesos terapéuticos.
- Relacionar pacientes y terapeutas con procesos terapéuticos.
- Reutilizar pacientes existentes en nuevos procesos terapéuticos.
- Registrar sesiones de los procesos.
- Registrar tareas opcionales por sesión.
- Consultar el historial de atención terapéutica.
- Recuperar y actualizar contraseñas de usuarios mediante los flujos correspondientes.
- Consumir las operaciones HTTP documentadas sin requerir tokens de acceso durante el desarrollo.

### 12.1 Funcionalidades fuera del alcance

No forman parte del alcance del sistema:

- Registro de clínicas.
- Administración de clínicas.
- Asociación de usuarios con clínicas.
- Asociación de pacientes con clínicas.
- Asociación de procesos terapéuticos con clínicas.
- Segmentación de información por clínicas.
- Arquitectura multi-tenant.
- Administración dinámica de tipos de terapia mediante la API.
- Persistencia de tipos de terapia en DynamoDB.
- Suscripciones comerciales.
- Planes de contratación SaaS.
- Administración de organizaciones externas.

### 12.2 Alcance de la etapa inicial de desarrollo

Durante esta etapa no se deberán implementar:

- Protección de endpoints mediante tokens de acceso.
- Guards destinados a exigir tokens para consumir operaciones HTTP.
- Validaciones de acceso basadas en roles.
- Restricciones de acceso basadas en la identidad del usuario que realiza la solicitud.
- Restricciones de acceso basadas en la pertenencia de un recurso a un terapeuta.

Los roles y las relaciones entre entidades deberán conservarse como parte del modelo funcional.

Los endpoints deberán ejecutar sus operaciones a partir de los parámetros y datos establecidos en sus contratos HTTP.

Las funcionalidades existentes del módulo Auth deberán respetar sus contratos específicos definidos en OpenAPI, sin convertirse en una dependencia obligatoria para consumir los demás módulos.

El objetivo de esta etapa será completar el desarrollo funcional de Vera Balance y validar los flujos principales de atención terapéutica.

La utilización de datos reales y la puesta en producción requerirán incorporar previamente los controles de autenticación, autorización y protección de información clínica correspondientes.

---

## 13. Recuperación de contraseña

- `POST /auth/forgot-password` recibe un email y devuelve el mismo mensaje genérico, exista o no el usuario.
- La consulta, generación, persistencia y entrega se procesan en segundo plano.
- Los fallos internos de ese procesamiento no cambian la respuesta pública ni exponen el email o código en logs.
- Se reutiliza la consulta por email del módulo Users.
- Los correos se envían a la dirección registrada, mediante Resend.
- El código tiene seis dígitos, dura cinco minutos y es de un solo uso para restablecer la contraseña de ese usuario.
- El hash del código y su fecha de vencimiento se guardan en el item `USER`, según `DB.md`.
- Cada emisión reemplaza el código anterior.
- No existe un límite de solicitudes en la aplicación durante esta etapa de desarrollo.
- La solicitud no cambia la contraseña.
- El flujo de restablecimiento deberá rechazar códigos vencidos, sustituidos o consumidos.
- El código vigente deberá consumirse al cambiar la contraseña.
- Las contraseñas deberán almacenarse mediante hashes seguros.
- Las contraseñas, hashes y códigos de recuperación no deberán exponerse en las respuestas HTTP.

---

## 14. Estatus generales

Los estatus generales utilizados por las entidades correspondientes estarán definidos mediante los siguientes valores:

| Valor | Descripción |
|---|---|
| `active` | Activo. |
| `inactive` | Inactivo. |

### Reglas

- Los valores deberán mantenerse en inglés y minúsculas.
- El BAAS deberá utilizar los valores definidos en los contratos OpenAPI.
- DynamoDB deberá almacenar los valores correspondientes en inglés.
- El MFE deberá utilizar los valores recibidos desde el BAAS.
- Las etiquetas visuales podrán representarse en español.
- No se deberán almacenar las traducciones de los estatus como valores de persistencia.
- Los estatus específicos de los procesos terapéuticos y registros de sesión deberán respetar sus respectivos catálogos.

---

## 15. Modelo funcional de relaciones

El modelo funcional del sistema estará compuesto por las siguientes entidades:

- Usuarios (`USER`).
- Pacientes (`PATIENT`).
- Procesos terapéuticos (`THERAPEUTIC_PROCESS`).
- Relaciones entre pacientes y procesos terapéuticos (`PATIENT_THERAPEUTIC_PROCESS`).
- Registros de sesión (`RECORD`).
- Tareas (`HOME_WORK`).

Adicionalmente, existirá un catálogo estático de tipos de terapia dentro del BAAS.

### 15.1 Relaciones funcionales

| Entidad origen | Entidad destino | Relación |
|---|---|---|
| Terapeuta | Proceso terapéutico | 1:N |
| Paciente | Proceso terapéutico | N:M |
| Tipo de terapia | Proceso terapéutico | 1:N |
| Proceso terapéutico | Registro de sesión | 1:N |
| Registro de sesión | Tarea | 1:N |
| Proceso terapéutico | Tarea | 1:N, mediante registros de sesión |

### 15.2 Diagrama funcional

```text
USER (therapist)
    │
    │ 1:N
    ▼
THERAPEUTIC_PROCESS ◄──── THERAPY_TYPE
    │                     Catálogo JSON del BAAS
    │
    ├── PATIENT_THERAPEUTIC_PROCESS
    │           │
    │           └── PATIENT
    │
    └── RECORD
          │
          └── HOME_WORK
```

### 15.3 Reglas de consistencia

- El proceso terapéutico será la entidad central para determinar las relaciones funcionales.
- Los pacientes serán independientes de los procesos terapéuticos.
- Los terapeutas serán usuarios del sistema con rol `therapist`.
- Los tipos de terapia serán elementos de configuración del BAAS y no entidades persistentes.
- Los registros de sesión dependerán de un proceso terapéutico existente.
- Las tareas dependerán de un registro de sesión existente.
- No se deberán introducir relaciones redundantes que no estén justificadas por los patrones de acceso documentados en `DB.md`.
- Las relaciones y los contratos deberán mantener consistencia entre el BAAS, el MFE y DynamoDB.

Las definiciones de persistencia, claves primarias, índices secundarios y patrones de acceso estarán documentadas en `docs/DB.md`.

Los contratos de comunicación HTTP estarán documentados en `docs/baas-vera-balance-dashboard.yml`.