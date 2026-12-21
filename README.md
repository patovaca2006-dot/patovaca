# POWERTRON-SOLIDITY

## Proyecto académico UTPL

**Autor:** Patricio Vaca  
**Proyecto:** Implementación de un entorno reproducible para contratos inteligentes Solidity mediante Docker.

## 1. Descripción

Este proyecto implementa un entorno de desarrollo y
ejecución de contratos inteligentes utilizando Solidity,
Hardhat y Docker.
El objetivo es facilitar la compilación, prueba y
despliegue local de contratos inteligentes.

## 2. Arquitectura del entorno

El proyecto utiliza una arquitectura contenerizada
para garantizar un entorno reproducible.

### Componentes principales

- Docker: plataforma de contenerización.
- Node.js 22: entorno de ejecución.
- npm: gestor de dependencias.
- Solidity 0.8.24: lenguaje de contratos inteligentes.
- Hardhat 2.28.0: framework de desarrollo y pruebas.

### Estructura del proyecto

POWERTRON-SOLIDITY/
├── contracts/
│   └── Trazabilidad.sol
├── test/
│   └── Trazabilidad.test.js
├── scripts/
│   └── deploy.js
├── Dockerfile
├── docker-compose.yml
├── hardhat.config.js
├── package.json
├── package-lock.json
└── README.md

## 3. Contrato inteligente: Trazabilidad

El contrato Trazabilidad.sol permite registrar y
consultar eventos asociados a un producto agrícola.

Para el caso práctico se utiliza un lote de café
identificado mediante un código único.

### Información registrada en Blockchain

Cada registro almacena:

- ID del producto: identificador del lote de café.
- Etapa: actividad realizada en la cadena productiva.
- Ubicación: lugar donde ocurre el evento.
- Hash documental: huella digital SHA-256 del documento.
- Fecha: marca de tiempo del bloque.
- Responsable: dirección de la cuenta que registra el evento.

### Funciones principales

**registrarEvento():**
Registra una nueva etapa del producto y emite un evento
en la blockchain.

**consultarCantidad():**
Devuelve la cantidad de registros asociados al producto.

**consultarRegistro():**
Permite consultar los datos de un registro específico.

### Ejemplo de trazabilidad

Producto: CAFE-EC-001

Etapa: Cosecha

Ubicación: Loja, Ecuador

Documento: Documento de cosecha del lote.

El contrato almacena el hash del documento para permitir
verificar posteriormente su integridad.
## 4. Instalación y ejecución

El entorno se construye utilizando Docker Compose.

### Construir la imagen

```bash
docker compose build
