# Manual de Usuario: DBLP OntoSystem

## 1. Introducción
Bienvenido a **DBLP OntoSystem**, la plataforma web interactiva diseñada para la catalogación y visualización semántica de la producción científica de la **Dra. Mireya Tovar Vidal**. Esta guía rápida le enseñará cómo interactuar con el sistema de manera eficiente.

## 2. Gestión de Publicaciones (Pestaña "Publicaciones")
Al ingresar a la aplicación, se muestra la tabla con el listado completo de los artículos científicos registrados en la ontología.

### A. Registrar una Nueva Publicación (Alta)
1. Presione el botón **"Nueva Publicación"** situado en la esquina superior derecha.
2. Seleccione el **Tipo/Clase** de publicación:
   * **Artículo de Revista (Journal)** para revistas indexadas.
   * **Artículo de Congreso (Conference)** para congresos, simposios y coloquios.
3. Rellene los campos requeridos:
   * **Clave DBLP**: Identificador de indexación (ej. `j64` o `c42`).
   * **Título**: Título original de la publicación.
   * **Autores**: Ingrese los autores separados por comas (ej. `Ana Laura Lezama Sánchez, Mireya Tovar Vidal`). El sistema creará un individuo independiente para cada autor de forma automática.
   * **Revista / Conferencia (Venue)**: Nombre de la sede editorial (ej. `Computación y Sistemas (CyS)`).
   * **Año**: Año de edición.
   * **Volumen** (Opcional): Número de volumen/ejemplar.
   * **Páginas** (Opcional): Rango de páginas del artículo.
4. Haga clic en **"Guardar Cambios"** para registrar e inyectar el artículo directamente en el archivo ontológico OWL.

### B. Modificar una Publicación (Cambio)
1. Localice la fila del artículo en la tabla.
2. Coloque el cursor sobre la fila y haga clic en el botón de **lápiz** (Editar).
3. Modifique los campos necesarios y presione **"Guardar Cambios"**.

### C. Eliminar una Publicación (Baja)
1. Coloque el cursor sobre la fila del artículo que desea borrar.
2. Haga clic en el botón de **papelera roja** (Eliminar).
3. Confirme la ventana de advertencia de su navegador.

---

## 3. Panel Ontológico (Pestaña "Ontología & SPARQL")
Seleccione la pestaña **"Ontología & SPARQL"** en la barra lateral izquierda para acceder al laboratorio de validación semántica del sistema.

### A. Módulos Estadísticos
El panel superior despliega tres métricas calculadas en tiempo real a partir del archivo `.owl`:
* **Total Publicaciones**: Cantidad de artículos (Journal y Conference) registrados.
* **Autores Únicos**: Número total de investigadores colaboradores identificados.
* **Revistas / Congresos**: Total de foros de difusión científica registrados en la base.

### B. Consultas SPARQL (Preguntas de Competencia)
Para validar que el modelo responde adecuadamente al dominio científico, puede hacer uso de las plantillas predefinidas en el menú izquierdo:
1. Haga clic sobre cualquiera de las **Preguntas de Competencia (DBLP)** enlistadas (ej. *PC2: Artículos con sus autores*).
2. Se cargará el código de la consulta SPARQL correspondiente en el editor de texto.
3. Pulse el botón **"Ejecutar Consulta"**.
4. La tabla de la derecha desplegará instantáneamente las tripletas e individuos que responden a los criterios lógicos ingresados.

### C. Exportar Ontología (Descargar OWL)
Si desea realizar razonamientos lógicos avanzados, consistencias de coherencia de clases o importar la ontología a un software externo como **Protégé**:
1. Ingrese a la pestaña **"Ontología & SPARQL"**.
2. Haga clic en el botón **"Descargar OWL"**.
3. Se iniciará la descarga del archivo `library.owl` con los estándares de sintaxis formal W3C RDF/XML listos para su uso.
