#!/bin/bash

# Act 8 - Sistema de Ontología
# Script para iniciar Frontend y Backend simultáneamente

echo "🚀 Iniciando Sistema de Ontología..."

# Función para limpiar procesos al salir
cleanup() {
    echo "🛑 Deteniendo servicios..."
    kill $(jobs -p)
    exit
}

trap cleanup EXIT

# Iniciar Backend (API)
echo "📂 Iniciando Backend en puerto 4000..."
cd api && npm run dev &

# Iniciar Frontend (App)
echo "🌐 Iniciando Frontend..."
cd app && npm run dev &

# Mantener el script activo
wait
