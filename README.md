# AIHUB

Agent Continuity Hub es una base local-first para centralizar memoria operativa y conversacional entre agentes de IA.

## Estado actual

Implementación inicial con:

- Arquitectura por módulos en `src/`:
  - `core/`
  - `storage/`
  - `adapters/`
  - `compaction/`
  - `precedents/`
  - `ui/`
  - `extension.ts`
- Esquema SQLite inicial en `src/storage/migrations/001_initial_core.sql`
- Lógica base para:
  - Context Packet Builder con presupuestos y deltas
  - Compaction Engine (microcompaction + tool offloading)
  - ConsistencyHintService con fingerprint semántico
  - Prompt Tracker con cálculo ponderado de progreso
- Pruebas mínimas con Node test runner (`npm test`)

## Objetivo de producto

Reducir uso de tokens mediante:

- microcompaction semántica de historial,
- offloading de resultados pesados de herramientas,
- inyección por delta,
- presupuestos estrictos por bloque de contexto.
