<div align="center">
  <h3>Benemérita Universidad Autónoma de Puebla</h3>
  <h4>Facultad de Ciencias de la Computación</h4>
  <h4>Ingeniería en Ciencias de la Computación</h4>
  <br/>
  <strong>Materia:</strong> Web Semántica<br/>
  <strong>Docente:</strong> Dra. Mireya Tovar Vidal<br/>
  <br/>
  <strong>Actividad 8:</strong> Reporte Proyecto Ontología (Manual Técnico)<br/>
  <br/>
  <strong>Alumno:</strong> Angel Gabriel Sosa Morales<br/>
  <strong>Matrícula:</strong> 202161606<br/>
  <br/>
  <strong>Fecha:</strong> Mayo 2026
</div>

---

## Indicaciones de la Actividad
Dado el caso de uso asignado en clase y siguiendo una metodología de diseño de ontologías realiza un reporte que incluya:
* **a.** Introducción
* **b.** Escenario
* **c.** Preguntas de competencia, mínimo 5 preguntas.
* **d.** Descripción de clases, jerarquía de clases
* **e.** Propiedades de dato
* **f.** Propiedades de objeto
* **g.** Instancias, mínimo 5, que incluya información de las propiedades
* **h.** Diagrama de la ontología
* **i.** Consultas en SPARQL que permitan responder las preguntas de competencia, con impresión de pantalla de la salida.
* **j.** Conclusiones
* **k.** Referencias

*2. Anexa estas indicaciones como primera hoja del reporte.*

---

# Manual Técnico: DBLP OntoSystem

## 1. Introducción

**DBLP OntoSystem** es una plataforma web para la gestión y catalogación de producción científica (artículos de revistas y conferencias) adaptada al ecosistema de la Web Semántica. Utiliza el estándar **OWL 2 (Web Ontology Language)** para formalizar las relaciones conceptuales entre publicaciones, autores y foros editoriales (journals y congresos), implementando además un simulador de consultas **SPARQL** para la validación lógica del modelo.

## 2. Descripción del Problema

El seguimiento de la trayectoria académica de los investigadores tradicionalmente se almacena en registros bibliográficos planos (como listados HTML o bases de datos relacionales simples) que dificultan:
* La detección automática de colaboraciones recurrentes.
* La clasificación estricta de foros de publicación y sus metadatos.
* La ejecución de consultas semánticas transversales (ej. filtrar coautores cruzando años específicos de manera inferida).

Este sistema soluciona dicha necesidad al representar las publicaciones científicas de la **Dra. Mireya Tovar Vidal** mediante tripletas semánticas (Sujeto, Predicado, Objeto), vinculando dinámicamente cada artículo con sus múltiples coautores y sedes editoriales bajo el estándar OWL.

## 3. Diseño y Estructura del Sistema

La aplicación está diseñada bajo una arquitectura desacoplada en tres capas:

1. **Frontend (React / TypeScript)**: Interfaz de usuario enriquecida que permite realizar las operaciones CRUD (Altas, Bajas, Cambios) sobre la base de conocimiento y ejecutar plantillas SPARQL interactivas.
2. **Backend (Node.js / Express)**: API RESTful encargada de la persistencia de datos en JSON, la traducción lógica de los registros a tripletas OWL/XML, y el procesamiento simulado de consultas SPARQL.
3. **Capa Semántica (Ontología OWL 2)**: Representada en el archivo `library.owl` serializado en sintaxis RDF/XML compatible con herramientas de razonamiento lógico como Protégé.

### Especificación del Modelo Ontológico

* **Clases (Taxonomía)**:
  * `Publicacion` (Superclase)
    * `ArticuloJournal` (Subclase)
    * `ArticuloConferencia` (Subclase)
  * `Autor`
  * `RevistaConferencia`
* **Propiedades de Datos (Datatype Properties)**:
  * `titulo` (Domain: `Publicacion`, Range: `xsd:string`) - Título del artículo.
  * `año` (Domain: `Publicacion`, Range: `xsd:integer`) - Año de publicación.
  * `volumen` (Domain: `ArticuloJournal`, Range: `xsd:string`) - Volumen/edición (específico de Journal).
  * `paginas` (Domain: `Publicacion`, Range: `xsd:string`) - Rango de páginas de la publicación.
  * `clave` (Domain: `Publicacion`, Range: `xsd:string`) - Clave identificadora DBLP (ej. j64).
  * `nombre` (Domain: `Autor` ∪ `RevistaConferencia`, Range: `xsd:string`) - Nombre completo de autores o foros editoriales.
* **Propiedades de Objetos (Object Properties)**:
  * `tieneAutor` (Domain: `Publicacion`, Range: `Autor`) - Vincula una publicación con sus creadores.
  * `publicadoEn` (Domain: `Publicacion`, Range: `RevistaConferencia`) - Vincula una publicación con su foro.

## 4. Algoritmos y Módulos Principales

### Pipeline de Sincronización Ontológica (`updateOWL`)
Cada vez que el backend recibe una modificación en los registros mediante los endpoints REST (`POST`, `PUT`, `DELETE`), se dispara de forma síncrona el generador de la base de conocimiento OWL:

1. **Lectura de Origen**: Lee el arreglo plano en `data.json`.
2. **Construcción del Encabezado**: Define el documento RDF/XML y establece el espacio de nombres (`http://www.semanticweb.org/ontologies/dblp#`).
3. **Generación de Clases e Interrelaciones**:
   * Escribe las declaraciones de las clases y propiedades.
   * Extrae dinámicamente y sin repetición todos los nombres de autores procesando los campos delimitados por comas (ej. `"Ana Laura Lezama Sánchez, Mireya Tovar Vidal"` se convierte en dos individuos independientes en la clase `Autor`).
   * Extrae los foros editoriales (`RevistaConferencia`).
4. **Instanciación de Publicaciones**: Traduce cada artículo a un `NamedIndividual` asignándole su tipo correspondiente (`ArticuloJournal` o `ArticuloConferencia`), mapeando sus valores literales y agregando referencias de objeto `tieneAutor` y `publicadoEn` cruzando los IDs normalizados de autores y venues.
5. **Persistencia Física**: Serializa el árbol completo en el archivo `library.owl`.

## 5. Requisitos de Hardware y Software

### Requisitos de Software
* **Entorno de Ejecución**: Node.js v18.0.0 o superior.
* **Gestor de Paquetes**: NPM v9.0.0 o superior.
* **Navegador Web**: Google Chrome o Microsoft Edge con soporte para estándares ES6.

### Requisitos de Hardware
* **Procesador**: 2.0 GHz de doble núcleo o superior.
* **Memoria RAM**: 4 GB mínimo.
* **Espacio en Disco**: 100 MB de espacio disponible.

## 6. Instalación y Ejecución

1. Extraer el paquete del proyecto.
2. Iniciar la aplicación ejecutando el script bash de automatización:
   ```bash
   ./run.sh
   ```
3. El frontend estará disponible en `http://localhost:5173` y el servidor API correrá en `http://localhost:4000`.

## 7. Manual de Usuario (Funcionalidad del Sistema)

### 7.1. Introducción al Uso de la Interfaz
La interfaz de **DBLP OntoSystem** está diseñada para gestionar dinámicamente las publicaciones del repositorio y realizar validaciones semánticas en tiempo real.

### 7.2. Gestión de Publicaciones (Altas, Bajas y Cambios)
En la sección principal (pestaña **"Publicaciones"**), el usuario puede interactuar con el listado de publicaciones científicas registradas:

* **Alta (Registrar una Nueva Publicación)**:
  1. Presione el botón **"Nueva Publicación"** situado en la esquina superior derecha.
  2. Seleccione el tipo de publicación: **Artículo de Revista (Journal)** o **Artículo de Congreso (Conference)**.
  3. Rellene los campos obligatorios (*Clave DBLP*, *Título*, *Autores* separados por comas, *Revista/Conferencia*, *Año*, *Volumen* y *Páginas*).
  4. Haga clic en **"Guardar Cambios"** para inyectar automáticamente el registro en la ontología `library.owl`.
* **Cambio (Modificar una Publicación)**:
  1. Localice la publicación en la tabla y haga clic en el icono de **lápiz** (Editar).
  2. Modifique los campos necesarios en el formulario y presione **"Guardar Cambios"**.
* **Baja (Eliminar una Publicación)**:
  1. Haga clic en el icono de la **papelera de reciclaje** (Eliminar) en la fila de la publicación correspondiente.
  2. Confirme la eliminación en la advertencia de diálogo del navegador para actualizar la base de conocimientos.

### 7.3. Consultas y Reportes (Pestaña "Ontología & SPARQL")
El laboratorio semántico permite realizar auditorías al modelo mediante:
* **Módulos Estadísticos**: Despliegue de métricas en tiempo real (Publicaciones totales, Autores únicos y Venues de publicación) extraídas del procesamiento ontológico.
* **Consultas SPARQL**: Selección y ejecución interactiva de las Preguntas de Competencia (PC1 a PC7) para listar las relaciones de autores, coautores y años mediante consultas de grafos.
* **Exportar OWL**: Botón **"Descargar OWL"** para obtener el archivo `library.owl` con los últimos cambios y poder visualizar el diagrama de clases e individuos en herramientas como **Protégé**.

---

## 8. Conclusiones

La implementación de DBLP OntoSystem demuestra la viabilidad de utilizar ingeniería semántica para resolver problemas de estructuración y consulta de información científica. Mediante la automatización del flujo de traducción desde almacenes estructurados planos (JSON) a grafos formales (OWL/XML), se dota al repositorio institucional de una estructura lista para análisis automatizados, inferencia y web de datos, garantizando una administración escalable de la producción científica.

## 9. Bibliografía

* Antoniou, G., & van Harmelen, F. (2004). *A Semantic Web Primer*. MIT Press.
* Noy, N. F., & McGuinness, D. L. (2001). *Ontology Development 101: A Guide to Creating Your First Ontology*.
* W3C Recommendation. (2012). *OWL 2 Web Ontology Language Document Overview*.
