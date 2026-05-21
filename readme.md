# Pre-Entrega de Proyecto - TechLab

**Curso:** Node.js - jueves 20 a 22hs
**Profesor:** Jean Paul Ferreira
**Ayudante:** Sofía Tarrabusi
**Estudiante:** Mariela Tonietti


Herramienta de consola (CLI) interactiva desarrollada en Node.js para la gestión de productos de una tienda en línea consumiendo la API de FakeStore de manera asincrónica

## Requisitos Previos
* Node.js instalado (v18 o superior recomendado)

## Instalación
Para instalar las dependencias necesarias, ejecuta en la terminal:
```bash
npm install
```

## Comandos Disponibles para Ejecución

1. **Consultar todos los productos:**
   ```bash
   npm run start GET products
   ```

2. **Consultar un producto específico (ID 7):**
   ```bash
   npm run start GET products/7
   ```

3. **Crear un producto nuevo:**
   ```bash
   npm run start POST products "Zapatillas" 150 deportes
   ```

4. **Simular eliminar un producto (ID 7):**
   ```bash
   npm run start DELETE products/7
   ```

