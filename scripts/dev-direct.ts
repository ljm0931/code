#!/usr/bin/env bun
/**
 * Direct dev entrypoint — injects MACRO defines into globalThis
 * and then loads cli.tsx. No `bun -d` needed.
 *
 * Usage: bun run dev:direct
 */
import pkg from '../package.json'
import { getMacroDefines } from './defines.ts'

// Inject MACRO into globalThis (same as bun -d does, but at runtime)
const defines = getMacroDefines()
const MACRO: Record<string, string> = {}
for (const [key, value] of Object.entries(defines)) {
  const prop = key.replace('MACRO.', '')
  MACRO[prop] = JSON.parse(value)
}
;(globalThis as typeof globalThis & { MACRO: typeof MACRO }).MACRO = MACRO

// Set default feature flags for dev
process.env.FEATURE_BUDDY ??= '1'
process.env.FEATURE_TRANSCRIPT_CLASSIFIER ??= '1'

// Forward to cli.tsx
await import('../src/entrypoints/cli.tsx')
