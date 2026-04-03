import type { ModelName } from './model.js'
import type { APIProvider } from './providers.js'
import { getAPIProvider } from './providers.js'

/**
 * Model configuration for Anthropic providers (firstParty, bedrock, vertex, foundry).
 * Non-Anthropic providers (openai, gemini, ollama) use their own model strings
 * resolved at runtime via environment variables.
 */
export type AnthropicModelConfig = {
  firstParty: ModelName
  bedrock: ModelName
  vertex: ModelName
  foundry: ModelName
}

/**
 * Extended model config that supports all providers including non-Anthropic ones.
 */
export type ModelConfig = AnthropicModelConfig & {
  openai?: ModelName
  gemini?: ModelName
  ollama?: ModelName
}

// @[MODEL LAUNCH]: Add a new CLAUDE_*_CONFIG constant here. Double check the correct model strings
// here since the pattern may change.

export const CLAUDE_3_7_SONNET_CONFIG = {
  firstParty: 'claude-3-7-sonnet-20250219',
  bedrock: 'us.anthropic.claude-3-7-sonnet-20250219-v1:0',
  vertex: 'claude-3-7-sonnet@20250219',
  foundry: 'claude-3-7-sonnet',
} as const satisfies AnthropicModelConfig

export const CLAUDE_3_5_V2_SONNET_CONFIG = {
  firstParty: 'claude-3-5-sonnet-20241022',
  bedrock: 'anthropic.claude-3-5-sonnet-20241022-v2:0',
  vertex: 'claude-3-5-sonnet-v2@20241022',
  foundry: 'claude-3-5-sonnet',
} as const satisfies AnthropicModelConfig

export const CLAUDE_3_5_HAIKU_CONFIG = {
  firstParty: 'claude-3-5-haiku-20241022',
  bedrock: 'us.anthropic.claude-3-5-haiku-20241022-v1:0',
  vertex: 'claude-3-5-haiku@20241022',
  foundry: 'claude-3-5-haiku',
} as const satisfies AnthropicModelConfig

export const CLAUDE_HAIKU_4_5_CONFIG = {
  firstParty: 'claude-haiku-4-5-20251001',
  bedrock: 'us.anthropic.claude-haiku-4-5-20251001-v1:0',
  vertex: 'claude-haiku-4-5@20251001',
  foundry: 'claude-haiku-4-5',
} as const satisfies AnthropicModelConfig

export const CLAUDE_SONNET_4_CONFIG = {
  firstParty: 'claude-sonnet-4-20250514',
  bedrock: 'us.anthropic.claude-sonnet-4-20250514-v1:0',
  vertex: 'claude-sonnet-4@20250514',
  foundry: 'claude-sonnet-4',
} as const satisfies AnthropicModelConfig

export const CLAUDE_SONNET_4_5_CONFIG = {
  firstParty: 'claude-sonnet-4-5-20250929',
  bedrock: 'us.anthropic.claude-sonnet-4-5-20250929-v1:0',
  vertex: 'claude-sonnet-4-5@20250929',
  foundry: 'claude-sonnet-4-5',
} as const satisfies AnthropicModelConfig

export const CLAUDE_OPUS_4_CONFIG = {
  firstParty: 'claude-opus-4-20250514',
  bedrock: 'us.anthropic.claude-opus-4-20250514-v1:0',
  vertex: 'claude-opus-4@20250514',
  foundry: 'claude-opus-4',
} as const satisfies AnthropicModelConfig

export const CLAUDE_OPUS_4_1_CONFIG = {
  firstParty: 'claude-opus-4-1-20250805',
  bedrock: 'us.anthropic.claude-opus-4-1-20250805-v1:0',
  vertex: 'claude-opus-4-1@20250805',
  foundry: 'claude-opus-4-1',
} as const satisfies AnthropicModelConfig

export const CLAUDE_OPUS_4_5_CONFIG = {
  firstParty: 'claude-opus-4-5-20251101',
  bedrock: 'us.anthropic.claude-opus-4-5-20251101-v1:0',
  vertex: 'claude-opus-4-5@20251101',
  foundry: 'claude-opus-4-5',
} as const satisfies AnthropicModelConfig

export const CLAUDE_OPUS_4_6_CONFIG = {
  firstParty: 'claude-opus-4-6',
  bedrock: 'us.anthropic.claude-opus-4-6-v1',
  vertex: 'claude-opus-4-6',
  foundry: 'claude-opus-4-6',
} as const satisfies AnthropicModelConfig

export const CLAUDE_SONNET_4_6_CONFIG = {
  firstParty: 'claude-sonnet-4-6',
  bedrock: 'us.anthropic.claude-sonnet-4-6',
  vertex: 'claude-sonnet-4-6',
  foundry: 'claude-sonnet-4-6',
} as const satisfies AnthropicModelConfig

// @[MODEL LAUNCH]: Register the new config here.
export const ALL_MODEL_CONFIGS = {
  haiku35: CLAUDE_3_5_HAIKU_CONFIG,
  haiku45: CLAUDE_HAIKU_4_5_CONFIG,
  sonnet35: CLAUDE_3_5_V2_SONNET_CONFIG,
  sonnet37: CLAUDE_3_7_SONNET_CONFIG,
  sonnet40: CLAUDE_SONNET_4_CONFIG,
  sonnet45: CLAUDE_SONNET_4_5_CONFIG,
  sonnet46: CLAUDE_SONNET_4_6_CONFIG,
  opus40: CLAUDE_OPUS_4_CONFIG,
  opus41: CLAUDE_OPUS_4_1_CONFIG,
  opus45: CLAUDE_OPUS_4_5_CONFIG,
  opus46: CLAUDE_OPUS_4_6_CONFIG,
} as const satisfies Record<string, ModelConfig>

export type ModelKey = keyof typeof ALL_MODEL_CONFIGS

/** Union of all canonical first-party model IDs, e.g. 'claude-opus-4-6' | 'claude-sonnet-4-5-20250929' | … */
export type CanonicalModelId =
  (typeof ALL_MODEL_CONFIGS)[ModelKey]['firstParty']

/** Runtime list of canonical model IDs — used by comprehensiveness tests. */
export const CANONICAL_MODEL_IDS = Object.values(ALL_MODEL_CONFIGS).map(
  c => c.firstParty,
) as [CanonicalModelId, ...CanonicalModelId[]]

/** Map canonical ID → internal short key. Used to apply settings-based modelOverrides. */
export const CANONICAL_ID_TO_KEY: Record<CanonicalModelId, ModelKey> =
  Object.fromEntries(
    (Object.entries(ALL_MODEL_CONFIGS) as [ModelKey, ModelConfig][]).map(
      ([key, cfg]) => [cfg.firstParty, key],
    ),
  ) as Record<CanonicalModelId, ModelKey>

// ──────────────────────────────────────────────
// Non-Anthropic Provider Model Configurations
// These are resolved at runtime via environment variables.
// The values here are defaults.
// ──────────────────────────────────────────────

/**
 * OpenAI model defaults.
 * Users can override via ANTHROPIC_MODEL env var when AI_PROVIDER=openai.
 */
export const OPENAI_MODEL_DEFAULTS = {
  gpt4o: 'gpt-4o',
  gpt4oMini: 'gpt-4o-mini',
  o1: 'o1',
  o1Mini: 'o1-mini',
  o3: 'o3',
  o3Mini: 'o3-mini',
} as const

/**
 * Gemini model defaults.
 * Users can override via ANTHROPIC_MODEL env var when AI_PROVIDER=gemini.
 */
export const GEMINI_MODEL_DEFAULTS = {
  gemini25Pro: 'gemini-2.5-pro',
  gemini25Flash: 'gemini-2.5-flash',
  gemini20Flash: 'gemini-2.0-flash',
  gemini20FlashLite: 'gemini-2.0-flash-lite',
} as const

/**
 * Ollama model defaults.
 * Users typically set OLLAMA_MODEL to their preferred model.
 */
export const OLLAMA_MODEL_DEFAULTS = {
  qwen3_32b: 'qwen3:32b',
  qwen3_8b: 'qwen3:8b',
  qwen3_14b: 'qwen3:14b',
  llama31_70b: 'llama3.1:70b',
  llama31_8b: 'llama3.1:8b',
  deepseekR1_32b: 'deepseek-r1:32b',
  deepseekR1_8b: 'deepseek-r1:8b',
  mistralLarge: 'mistral-large',
} as const

/**
 * Resolve the actual model name for the current provider.
 * Priority:
 * 1. ANTHROPIC_MODEL env var (works for all providers)
 * 2. Provider-specific env var (OPENAI_MODEL, GEMINI_MODEL, OLLAMA_MODEL)
 * 3. Default model for the provider
 */
export function resolveModelForProvider(): ModelName {
  const provider = getAPIProvider()

  // User explicitly set the model — use it regardless of provider
  if (process.env.ANTHROPIC_MODEL) {
    return process.env.ANTHROPIC_MODEL
  }

  switch (provider) {
    case 'openai':
      return (
        process.env.OPENAI_MODEL ||
        OPENAI_MODEL_DEFAULTS.gpt4o
      )
    case 'gemini':
      return (
        process.env.GEMINI_MODEL ||
        GEMINI_MODEL_DEFAULTS.gemini25Pro
      )
    case 'ollama':
      return (
        process.env.OLLAMA_MODEL ||
        OLLAMA_MODEL_DEFAULTS.qwen3_32b
      )
    default:
      // Anthropic providers use existing logic in model.ts
      return ''
  }
}
