# POWERTRON-SOLIDITY
## Sistema de trazabilidad de productos agrícolas mediante contratos inteligentes

**Proyecto académico:** Universidad Técnica Particular de Loja (UTPL)
**Autor:** Patricio Vaca
**Tecnología principal:** Solidity, Hardhat y Docker
**Versión:** 1.0.0

---

## 1. Introducción

POWERTRON-SOLIDITY es un proyecto académico orientado a implementar un entorno reproducible para desarrollar, compilar, probar y desplegar contratos inteligentes utilizando tecnología Blockchain.

Como caso práctico se desarrolla un contrato inteligente para registrar eventos de trazabilidad de productos agrícolas, utilizando como ejemplo un lote de café ecuatoriano.

La solución utiliza Docker para encapsular las herramientas y dependencias, Solidity para desarrollar la lógica del contrato y Hardhat para realizar la compilación, pruebas y despliegue local.

El propósito es demostrar cómo la tecnología Blockchain puede contribuir a la integridad, trazabilidad y consulta de información durante las diferentes etapas de una cadena productiva.

## Arquitectura multiplataforma Docker

El proyecto POWERTRON-SOLIDITY utiliza una imagen Docker multiplataforma compatible con AWS EC2 (AMD64) y Raspberry Pi 5 (ARM64). Docker selecciona automáticamente la arquitectura correspondiente al dispositivo.

![UTPL - Arquitectura Docker Multiplataforma](./Arquitectura%20Docker%20Multiplataforma%20para%20Blockchain.png)

**Imagen Docker:** `dockerpatricio2027/powertron-solidity:1.1.0`

---

## 2. Objetivos

### Objetivo general

Implementar un entorno reproducible basado en Docker para desarrollar y ejecutar un contrato inteligente de trazabilidad mediante Solidity y Hardhat.

### Objetivos específicos

- Configurar un entorno contenerizado con las herramientas necesarias.
- Desarrollar un contrato inteligente para registrar eventos de trazabilidad.
- Implementar mecanismos de validación y consulta de registros.
- Aplicar funciones hash para verificar la integridad documental.
- Ejecutar pruebas automatizadas del contrato.
- Publicar el código fuente en GitHub y la imagen de ejecución en Docker Hub.

## 3. Arquitectura tecnológica

El proyecto utiliza una arquitectura contenerizada. Cada tecnología cumple una función específica dentro del proceso de desarrollo.

| Tecnología | Función |
|---|---|
| Docker | Encapsula el entorno de ejecución. |
| Docker Compose | Facilita la construcción y administración del contenedor. |
| Node.js 22 | Proporciona el entorno de ejecución de JavaScript. |
| npm | Administra las dependencias del proyecto. |
| Solidity 0.8.24 | Lenguaje utilizado para desarrollar el contrato inteligente. |
| Hardhat 2.28.0 | Permite compilar, probar y desplegar contratos. |
| Ethers.js | Facilita la interacción con el contrato inteligente. |
| Chai | Permite realizar validaciones en las pruebas automatizadas. |

### Flujo de funcionamiento

1. Docker construye el entorno de ejecución.
2. Node.js y npm proporcionan las dependencias necesarias.
3. Hardhat compila el contrato Solidity.
4. Las pruebas automatizadas verifican su funcionamiento.
5. El script de despliegue publica el contrato en la red local de Hardhat.

## 4. Estructura del proyecto

```text
POWERTRON-SOLIDITY/
│
├── contracts/
│   └── Trazabilidad.sol
│
├── test/
│   └── Trazabilidad.test.js
│
├── scripts/
│   └── deploy.js
│
├── Dockerfile
├── docker-compose.yml
├── hardhat.config.js
├── package.json
├── package-lock.json
├── .dockerignore
├── .gitignore
└── README.md
```

### Descripción de los archivos

| Archivo o carpeta | Descripción |
|---|---|
| `contracts/` | Contiene los contratos inteligentes. |
| `Trazabilidad.sol` | Implementa la lógica de trazabilidad. |
| `test/` | Contiene las pruebas automatizadas. |
| `Trazabilidad.test.js` | Verifica el registro y consulta de eventos. |
| `scripts/` | Contiene los scripts de despliegue. |
| `deploy.js` | Ejecuta el despliegue del contrato. |
| `Dockerfile` | Define cómo construir la imagen Docker. |
| `docker-compose.yml` | Configura el servicio y el contenedor. |
| `hardhat.config.js` | Define el compilador y las rutas de Hardhat. |
| `package.json` | Declara dependencias y comandos del proyecto. |
| `package-lock.json` | Fija las versiones de las dependencias instaladas. |
| `.dockerignore` | Excluye archivos innecesarios de la imagen. |
| `.gitignore` | Evita publicar archivos generados o sensibles. |

## 5. Contrato inteligente: Trazabilidad.sol

El contrato `Trazabilidad.sol` permite registrar y consultar eventos asociados a un producto agrícola.

Para la demostración se utiliza un lote de café identificado mediante un código único:

**CAFE-EC-001**

Cada evento representa una etapa de la cadena productiva.

### Información registrada ON-CHAIN

| Campo | Descripción |
|---|---|
| productoId | Identificador único del producto o lote. |
| etapa | Actividad realizada, por ejemplo, cosecha o procesamiento. |
| ubicacion | Lugar donde ocurrió el evento. |
| hashDocumento | Huella digital SHA-256 del documento asociado. |
| fecha | Marca temporal del registro en Blockchain. |
| responsable | Dirección de la cuenta que registró el evento. |

### Funciones principales

**registrarEvento()**

Registra una nueva etapa del producto, almacena la información y emite el evento `EventoRegistrado`.

**consultarCantidad()**

Devuelve la cantidad de eventos registrados para un producto.

**consultarRegistro()**

Permite recuperar la información de un evento específico mediante su índice.

### Validaciones implementadas

El contrato verifica que:

- El identificador del producto no esté vacío.
- La etapa tenga información.
- La ubicación tenga información.
- El hash documental no sea cero.
- El índice consultado corresponda a un registro existente.

## 6. Modelo ON-CHAIN y OFF-CHAIN

La solución diferencia la información que se registra en Blockchain de los documentos que pueden mantenerse externamente.

| Información | Ubicación | Finalidad |
|---|---|---|
| Identificador del producto | ON-CHAIN | Identificar el lote. |
| Etapa productiva | ON-CHAIN | Registrar su evolución. |
| Ubicación | ON-CHAIN | Identificar dónde ocurrió el evento. |
| Fecha | ON-CHAIN | Mantener la referencia temporal. |
| Responsable | ON-CHAIN | Identificar la cuenta que registra. |
| Hash SHA-256 | ON-CHAIN | Verificar la integridad documental. |
| Documento original | OFF-CHAIN | Conservar la evidencia documental. |

**Nota:** El proyecto registra el hash del documento en el contrato. El almacenamiento externo del documento original no forma parte de esta implementación.

### Ejemplo práctico

| Parámetro | Valor |
|---|---|
| Producto | Café ecuatoriano |
| Identificador | CAFE-EC-001 |
| Etapa | Cosecha |
| Ubicación | Loja, Ecuador |
| Documento | Documento de cosecha del lote |
| Integridad | Hash SHA-256 |

Si posteriormente se modifica el documento original, su hash será diferente y podrá detectarse la alteración al compararlo con el valor registrado.

## 7. Entorno Docker

El proyecto utiliza Docker para proporcionar un entorno de desarrollo reproducible.

### Características del Dockerfile

- Imagen base: Node.js 22 Bookworm Slim.
- Directorio de trabajo: `/app`.
- Instalación de dependencias mediante `npm ci`.
- Copia del código fuente.
- Compilación del contrato durante la construcción.
- Ejecución de pruebas mediante el comando predeterminado del contenedor.

### Imagen pública

**Docker Hub:**

https://hub.docker.com/r/dockerpatricio2027/powertron-solidity

**Imagen publicada:**

`dockerpatricio2027/powertron-solidity:1.0.0`

## 8. Instalación y ejecución

### Requisitos

- Docker instalado.
- Docker Compose disponible.
- Acceso al repositorio de GitHub.

### Descargar el proyecto

```bash
git clone https://github.com/patovaca2006-dot/patovaca.git
cd patovaca
```

### Construir la imagen local

```bash
docker compose build
```

### Iniciar el entorno

```bash
docker compose up -d
```

### Ingresar al contenedor

```bash
docker exec -it SOLIDITY-PVACA bash
```

## 9. Compilación y pruebas

Desde el interior del contenedor, ejecutar:

### Compilar el contrato

```bash
npx hardhat compile
```

### Ejecutar las pruebas automatizadas

```bash
npx hardhat test
```

### Resultado esperado

```text
Trazabilidad POWERTRON

✔ Registra y consulta un evento de trazabilidad
✔ Rechaza un producto sin identificador

2 passing
```

Las pruebas verifican el registro de un evento, su consulta, la emisión del evento correspondiente y el rechazo de un identificador vacío.

## 10. Despliegue del contrato inteligente

Para realizar el despliegue local:

```bash
npx hardhat run scripts/deploy.js
```

El script realiza las siguientes operaciones:

1. Carga el contrato compilado.
2. Prepara la instancia del contrato.
3. Ejecuta el despliegue.
4. Espera su confirmación.
5. Muestra la dirección asignada al contrato.

**Importante:** Este procedimiento utiliza la red local temporal de Hardhat. No representa un despliegue en una blockchain pública ni en una red de producción.

## 11. Ejecución independiente desde Docker Hub

La imagen publicada puede descargarse y ejecutarse sin necesidad de reconstruir el proyecto.

### Descargar la imagen

```bash
docker pull dockerpatricio2027/powertron-solidity:1.0.0
```

### Ejecutar las pruebas

```bash
docker run --rm --network none dockerpatricio2027/powertron-solidity:1.0.0
```

El contenedor ejecuta automáticamente las pruebas definidas como comando predeterminado de la imagen.

La ejecución con `--network none` permite comprobar que las pruebas no requieren conectividad externa una vez construida la imagen.

## 12. Publicación del proyecto

El desarrollo se encuentra disponible en las siguientes plataformas:

### Código fuente – GitHub

Repositorio público:

https://github.com/patovaca2006-dot/patovaca

Contiene el contrato inteligente, las pruebas, los scripts, la configuración y la documentación técnica.

### Imagen ejecutable – Docker Hub

Repositorio público:

https://hub.docker.com/r/dockerpatricio2027/powertron-solidity

Imagen:

`dockerpatricio2027/powertron-solidity:1.0.0`

Permite descargar y ejecutar el entorno contenerizado.

## 13. Resultados obtenidos

Durante la implementación se consiguió:

- Construir un entorno reproducible con Docker.
- Configurar Solidity 0.8.24 y Hardhat 2.28.0.
- Desarrollar el contrato inteligente de trazabilidad.
- Implementar validaciones de los datos registrados.
- Ejecutar dos pruebas automatizadas satisfactorias.
- Desplegar el contrato en la red local de Hardhat.
- Publicar el código fuente en GitHub.
- Construir y publicar la imagen Docker en Docker Hub.
- Verificar la ejecución independiente de la imagen sin conexión de red.

## 14. Seguridad y buenas prácticas

El proyecto contempla las siguientes prácticas:

- Exclusión de archivos temporales y dependencias generadas.
- Uso de `.gitignore` y `.dockerignore`.
- Control de versiones mediante Git.
- Uso de `package-lock.json` para reproducir las dependencias.
- No inclusión de claves privadas ni credenciales reales en el repositorio.

## 15. Conclusiones

El proyecto POWERTRON-SOLIDITY demuestra la implementación de un entorno contenerizado para el desarrollo y ejecución de contratos inteligentes mediante Solidity y Hardhat.

El contrato desarrollado permite registrar y consultar eventos de trazabilidad de productos agrícolas, incorporando marcas temporales, responsables y hashes documentales para apoyar la verificación de integridad.

La utilización de Docker facilita la reproducción del entorno, mientras que GitHub y Docker Hub permiten distribuir el código fuente y la imagen ejecutable.

La implementación constituye una base académica para ampliar posteriormente el sistema con almacenamiento documental externo, gestión de usuarios, permisos y conexión con redes Blockchain públicas o privadas.

---

**POWERTRON | Desarrollo tecnológico y soluciones de infraestructura**

Proyecto académico UTPL – 2026
