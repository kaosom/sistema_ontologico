# Modelo Ontológico para la Gestión de una Base de Datos Bibliográfica DBLP

**Autores:** Angel Gabriel Sosa Morales  
**Matrícula:** 202161606  
**Materia:** Web Semántica  
**Fecha:** Mayo 2026  

---

### Resumen

Este artículo detalla el proceso de construcción de una ontología de dominio enfocada en la catalogación y gestión de publicaciones científicas extraídas del índice DBLP (Computer Science Bibliography), centrándose en el registro de investigación de la Dra. Mireya Tovar Vidal. Utilizando el estándar OWL 2, el modelo formaliza la jerarquía de las publicaciones (distinguiendo entre artículos de revista y de congreso) y sus interconexiones lógicas con coautores y foros de publicación (revistas y conferencias). Asimismo, se detalla la validación del modelo mediante consultas SPARQL y la integración en una plataforma web interactiva de gestión semántica.

**Palabras clave:** Web Semántica, OWL, SPARQL, DBLP, Ingeniería Ontológica, Mireya Tovar Vidal.

---

### 1. Introducción

El seguimiento de la producción académica e investigativa en las instituciones de educación superior ha cobrado una importancia crítica para evaluar el impacto del conocimiento científico generado. Sin embargo, los sistemas de bases de datos relacionales tradicionales a menudo carecen de la flexibilidad y la semántica formal requeridas para modelar de manera enriquecida los lazos entre artículos científicos, coautores y las entidades editoras correspondientes. La Web Semántica, a través del Lenguaje de Ontologías Web (OWL), ofrece las directrices técnicas para estructurar este conocimiento de forma estructurada e interpretable por máquinas. 

Este trabajo presenta "DBLP OntoSystem", un sistema integral diseñado para registrar y estructurar la trayectoria de investigación de la Dra. Mireya Tovar Vidal mediante una ontología formal en OWL 2. La base de conocimiento no solo almacena el inventario de publicaciones, sino que modela semánticamente las relaciones conceptuales que unen a los investigadores con sus publicaciones y eventos de difusión científica.

---

### 2. Estado del Arte

Dentro del ámbito de catalogación de metadatos bibliográficos en internet, existen esquemas globales altamente consolidados como Dublin Core (DC), el cual proporciona un conjunto básico de propiedades como creador, fecha y título. De igual manera, DBLP utiliza esquemas XML personalizados para almacenar y vincular millones de registros de ciencias de la computación. No obstante, al estructurar repositorios de investigación a nivel institucional o individual para su uso en razonadores semánticos locales, es fundamental contar con un esquema ontológico formal que distinga explícitamente entre diferentes foros editoriales y asigne tipologías estrictas a las publicaciones. Nuestra propuesta integra lo mejor de los metadatos tradicionales con la expresividad del estándar OWL 2 para habilitar búsquedas complejas basadas en lógica formal.

---

### 3. Marco Teórico

La arquitectura lógica de este proyecto escolar se sustenta sobre tres pilares conceptuales clave:
1. **OWL 2 (Web Ontology Language):** Estándar de la W3C diseñado para representar el conocimiento de manera explícita y formal mediante clases, propiedades e individuos, lo que permite inferir nuevos hechos a partir del conocimiento explícitamente declarado.
2. **Ingeniería Ontológica:** Disciplina que proporciona metodologías estructuradas para el desarrollo y mantenimiento de ontologías a lo largo de su ciclo de vida.
3. **SPARQL Protocol and RDF Query Language (SPARQL):** Lenguaje estándar de consulta para extraer datos semánticos que permite formular búsquedas transversales sobre la red de tripletas.

---

### 4. Metodología de Solución

Para guiar el diseño y construcción de la base de conocimientos, se adoptó la metodología clásica de **Grüninger y Fox**. Esta se centra en el cumplimiento de metas lógicas mediante el planteamiento y resolución de preguntas de competencia precisas.

#### A. Escenario Motivador
El departamento de investigación requiere un consolidado interactivo para rastrear la producción científica de los docentes. La información actualmente se encuentra dispersa en textos planos de DBLP. Es apremiante contar con un sistema web centralizado donde se puedan realizar operaciones CRUD de las publicaciones mientras se sincroniza dinámicamente un archivo de ontología OWL para su análisis en herramientas externas como Protégé, permitiendo además realizar búsquedas y validaciones semánticas directas sobre la plataforma.

#### B. Preguntas de Competencia (PC)
Las preguntas formuladas para delimitar la ontología de publicaciones son las siguientes:
* **PC1:** ¿Cuáles son las publicaciones registradas y en qué año se publicaron?
* **PC2:** ¿Qué autores participaron en la redacción de cada artículo científico?
* **PC3:** ¿En qué revista o congreso específico fue publicado cada trabajo de investigación?
* **PC4:** ¿Qué artículos fueron publicados recientemente (después del año 2025)?
* **PC5:** ¿Cuáles son los autores o colaboradores que registran participación en la ontología?
* **PC6:** ¿Cuáles son los artículos y sus años de publicación correspondientes a un autor específico (ej. "Ana Laura Lezama Sánchez")?
* **PC7:** ¿Qué coautores han colaborado en publicaciones con un autor específico (ej. "Mireya Tovar Vidal")?

#### C. Descripción de clases y jerarquía de clases (Taxonomía)
La estructura jerárquica de la ontología de publicaciones se define de la siguiente manera:
* **Publicacion:** Clase raíz para representar los trabajos de investigación.
  * **ArticuloJournal:** Subclase de `Publicacion` para representar artículos de revistas científicas indexadas.
  * **ArticuloConferencia:** Subclase de `Publicacion` para representar trabajos publicados en memorias de congresos, simposios y coloquios científicos.
* **Autor:** Clase encargada de almacenar las entidades que redactan los artículos.
* **RevistaConferencia:** Clase dedicada a catalogar los diferentes foros (journals, conferencias) donde se presentan los resultados de la investigación.

#### D. Propiedades de dato (Datatype Properties)

A continuación se detallan las propiedades de dato utilizadas en el modelo ontológico, especificando formalmente su dominio y rango para garantizar la consistencia en el razonamiento semántico:

| Propiedad | Descripción | Dominio (`rdfs:domain`) | Rango (`rdfs:range`) |
| :--- | :--- | :--- | :--- |
| **titulo** | Asigna la cadena de texto con el título original de la obra. | `Publicacion` | `xsd:string` |
| **año** | Almacena el número entero con el año de publicación original. | `Publicacion` | `xsd:integer` |
| **volumen** | Detalla el identificador de volumen y número para revistas. | `ArticuloJournal` | `xsd:string` |
| **paginas** | Indica el rango de páginas del artículo en el foro. | `Publicacion` | `xsd:string` |
| **clave** | Cadena de texto con el identificador único DBLP de la obra. | `Publicacion` | `xsd:string` |
| **nombre** | Almacena el nombre de los autores o foros editoriales. | `Autor` $\cup$ `RevistaConferencia` (Unión) | `xsd:string` |

#### E. Propiedades de objeto (Object Properties)

Las propiedades de objeto definen las relaciones semánticas dirigidas entre las clases de nuestra ontología, limitando formalmente los tipos de sujetos (dominio) y objetos (rango) permitidos:

| Propiedad | Descripción | Dominio (`rdfs:domain`) | Rango (`rdfs:range`) |
| :--- | :--- | :--- | :--- |
| **tieneAutor** | Vincula a una publicación con uno o más autores. | `Publicacion` | `Autor` |
| **publicadoEn** | Asocia una publicación con el foro editorial correspondiente. | `Publicacion` | `RevistaConferencia` |

#### F. Instancias (Individuos)
Para validar el sistema con datos reales de la Dra. Mireya Tovar Vidal, se registraron las siguientes 5 publicaciones iniciales:
1. **j64** (`ArticuloJournal`): "Comparative Analysis of Machine Learning and Deep Learning Models for Harassment and Discrimination Detection in Text" - Año: 2026 - Venue: "Computación y Sistemas (CyS)" - Autores: "Ana Laura Lezama Sánchez", "Mireya Tovar Vidal" - Páginas: "1-15".
2. **j63** (`ArticuloJournal`): "Evaluation of GRU with Attention and DistilBERT in Text Classification Tasks" - Año: 2026 - Venue: "Int. J. Comb. Optim. Probl. Informatics" - Autores: "Ana Laura Lezama Sánchez", "Mireya Tovar Vidal" - Páginas: "55-61".
3. **j62** (`ArticuloJournal`): "Detection of Depression Using Depression Indicators" - Año: 2025 - Venue: "Computación y Sistemas (CyS)" - Autores: "Erick Barrios González", "Mireya Tovar Vidal", "Meliza Contreras González" - Páginas: "135-143".
4. **c42** (`ArticuloConferencia`): "Synthetic Corpus of Emotions for Detection of Depression in Social Networks" - Año: 2025 - Venue: "MCPR 2025" - Autores: "Erick Barrios González", "Mireya Tovar Vidal", "María Teresa Torrijos Muñoz" - Páginas: "133-143".
5. **c41** (`ArticuloConferencia`): "Multi-label Classification of Texts on Harassment and Discrimination with Neural Networks" - Año: 2025 - Venue: "MCPR 2025" - Autores: "Ana Laura Lezama Sánchez", "Mireya Tovar Vidal" - Páginas: "165-174".

#### G. Diagrama de la ontología

```mermaid
graph TD
    Cosa --> Publicacion
    Publicacion --> ArticuloJournal
    Publicacion --> ArticuloConferencia
    Cosa --> Autor
    Cosa --> RevistaConferencia
    
    Publicacion -- tieneAutor --> Autor
    Publicacion -- publicadoEn --> RevistaConferencia
    
    Publicacion -.-> titulo_String
    Publicacion -.-> año_Integer
    Publicacion -.-> clave_String
    Publicacion -.-> paginas_String
    
    ArticuloJournal -.-> volumen_String
    
    Autor -.-> nombre_String
    RevistaConferencia -.-> nombre_Venue_String
```

---

### 5. Resultados

La validación funcional se realizó traduciendo las preguntas de competencia en consultas SPARQL ejecutadas directamente sobre el motor simulado de la aplicación, obteniendo resultados consistentes con la base de conocimiento cargada en OWL.

**PC1: Listado de publicaciones y su respectivo año**
```sparql
PREFIX : <http://www.semanticweb.org/ontologies/dblp#>
SELECT ?titulo ?año
WHERE {
  ?x rdf:type :Publicacion .
  ?x :titulo ?titulo .
  ?x :año ?año .
}
```

**PC2: Relación de artículos científicos y sus autores**
```sparql
PREFIX : <http://www.semanticweb.org/ontologies/dblp#>
SELECT ?titulo ?nombreAutor
WHERE {
  ?x rdf:type :Publicacion .
  ?x :titulo ?titulo .
  ?x :tieneAutor ?autor .
  ?autor :nombre ?nombreAutor .
}
```

**PC3: Publicaciones registradas y sus revistas o congresos de procedencia (Venues)**
```sparql
PREFIX : <http://www.semanticweb.org/ontologies/dblp#>
SELECT ?titulo ?nombreVenue
WHERE {
  ?x rdf:type :Publicacion .
  ?x :titulo ?titulo .
  ?x :publicadoEn ?venue .
  ?venue :nombre ?nombreVenue .
}
```

**PC4: Artículos publicados recientemente (Después del año 2025)**
```sparql
PREFIX : <http://www.semanticweb.org/ontologies/dblp#>
SELECT ?titulo ?año
WHERE {
  ?x rdf:type :Publicacion .
  ?x :titulo ?titulo .
  ?x :año ?año .
  FILTER (?año > 2025)
}
```

**PC5: Listado consolidado de todos los autores y coautores registrados**
```sparql
PREFIX : <http://www.semanticweb.org/ontologies/dblp#>
SELECT ?nombreAutor
WHERE {
  ?autor rdf:type :Autor .
  ?autor :nombre ?nombreAutor .
}
```

**PC6: Artículos y años de publicación filtrados por un autor en particular**
```sparql
PREFIX : <http://www.semanticweb.org/ontologies/dblp#>
SELECT ?titulo ?año
WHERE {
  ?x rdf:type :Publicacion .
  ?x :titulo ?titulo .
  ?x :año ?año .
  ?x :tieneAutor ?autor .
  ?autor :nombre "Ana Laura Lezama Sánchez" .
}
```

**PC7: Coautores que han colaborado con un autor específico y las publicaciones correspondientes**
```sparql
PREFIX : <http://www.semanticweb.org/ontologies/dblp#>
SELECT ?coautor ?publicacion
WHERE {
  ?x rdf:type :Publicacion .
  ?x :titulo ?publicacion .
  ?x :tieneAutor ?autor1 .
  ?autor1 :nombre "Mireya Tovar Vidal" .
  ?x :tieneAutor ?autor2 .
  ?autor2 :nombre ?coautor .
  FILTER (?coautor != "Mireya Tovar Vidal")
}
```

---

### 6. Imágenes del Sistema

*(Las capturas de pantalla de la interfaz web, incluyendo la visualización de la tabla de publicaciones DBLP y la ejecución de las consultas SPARQL correspondientes, pueden incorporarse en esta sección para el reporte final).*

---

### 7. Conclusiones

La transición de un esquema tradicional de inventario comercial a una ontología adaptada a los estándares académicos de indexación bibliográfica (DBLP) demuestra la versatilidad de la ingeniería ontológica para estructurar cualquier dominio del conocimiento. Mediante OWL 2, se logró una categorización limpia y una formalización robusta de la trayectoria científica de la investigadora, permitiendo un cruce rápido de coautores y venues a través de SPARQL. La sincronización automática en tiempo real del backend en NodeJS con el archivo `.owl` final garantiza que los investigadores puedan alimentar la plataforma y exportar inmediatamente el modelo consolidado para su análisis exhaustivo en razonadores externos.

---

### 8. Referencias

* Noy, N. F., y McGuinness, D. L. (2001). *Ontology Development 101: A Guide to Creating Your First Ontology*. Stanford University.
* W3C Semantic Web Activity. (2026). *OWL 2 Web Ontology Language Document Overview*. http://www.w3.org/TR/owl2-overview/
* Horridge, M. (2011). *A Practical Guide To Building OWL Ontologies Using Protégé 4*. University of Manchester.
