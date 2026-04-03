import type { AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS } from '../../services/analytics/index.js'
import { isEnvTruthy } from '../envUtils.js'

/**
 * Extended API provider types — supports multiple AI vendors beyond Anthropic.
 *
 * Provider selection priority:
 * 1. Explicit AI_PROVIDER env var (openai | gemini | ollama | anthropic)
 * 2. Legacy Claude Code env vars (CLAUDE_CODE_USE_BEDROCK, etc.)
 * 3. Default: 'anthropic' (firstParty)
 */
export type APIProvider =
  | 'anthropic'
  | 'bedrock'
  | 'vertex'
  | 'foundry'
  | 'openai'
  | 'gemini'
  | 'ollama'

/**
 * Determine which AI provider to use based on environment configuration.
 *
 * Priority:
 * 1. AI_PROVIDER env var (explicit override)
 * 2. Legacy Claude Code provider env vars
 * 3. Default: 'anthropic'
 */
export function getAPIProvider(): APIProvider {
  // New: explicit AI_PROVIDER override (highest priority)
  const explicitProvider = process.env.AI_PROVIDER?.toLowerCase()
  if (explicitProvider) {
    const validProviders: APIProvider[] = [
      'anthropic',
      'openai',
      'gemini',
      'ollama',
      'bedrock',
      'vertex',
      'foundry',
    ]
    if (validProviders.includes(explicitProvider as APIProvider)) {
      return explicitProvider as APIProvider
    }
  }

  // Legacy: Claude Code provider-specific env vars
  if (isEnvTruthy(process.env.CLAUDE_CODE_USE_BEDROCK)) return 'bedrock'
  if (isEnvTruthy(process.env.CLAUDE_CODE_USE_VERTEX)) return 'vertex'
  if (isEnvTruthy(process.env.CLAUDE_CODE_USE_FOUNDRY)) return 'foundry'

  // Default: Anthropic
  return 'anthropic'
}

/**
 * Check if the current provider is Anthropic (including first-party API).
 * Used for Anthropic-specific features like beta headers, client request IDs, etc.
 */
export function isAnthropicProvider(): boolean {
  const provider = getAPIProvider()
  return provider === 'anthropic' || provider === 'bedrock' || provider === 'vertex' || provider === 'foundry'
}

/**
 * Check if the current provider is OpenAI-compatible (OpenAI, Ollama, etc.).
 * These providers use the OpenAI API format.
 */
export function isOpenAICompatibleProvider(): boolean {
  const provider = getAPIProvider()
  return provider === 'openai' || provider === 'ollama'
}

/**
 * Check if ANTHROPIC_BASE_URL is a first-party Anthropic API URL.
 * Returns true if not set (default API) or points to api.anthropic.com
 * (or api-staging.anthropic.com for ant users).
 */
export function isFirstPartyAnthropicBaseUrl(): boolean {
  const baseUrl = process.env.ANTHROPIC_BASE_URL
  if (!baseUrl) {
    return true
  }
  try {
    const host = new URL(baseUrl).host
    const allowedHosts = ['api.anthropic.com']
    if (process.env.USER_TYPE === 'ant') {
      allowedHosts.push('api-staging.anthropic.com')
    }
    return allowedHosts.includes(host)
  } catch {
    return false
  }
}

/**
 * Get the base URL for the current provider.
 * Returns the appropriate endpoint based on AI_PROVIDER setting.
 */
export function getProviderBaseUrl(): string | undefined {
  const provider = getAPIProvider()
  switch (provider) {
    case 'openai':
      return process.env.OPENAI_BASE_URL || 'https://api.openai.com'
    case 'gemini':
      return process.env.GEMINI_BASE_URL || 'https://generativelanguage.googleapis.com'
    case 'ollama':
      return process.env.OLLAMA_BASE_URL || 'http://localhost:11434'
    case 'anthropic':
      return process.env.ANTHROPIC_BASE_URL
    default:
      return undefined
  }
}

/**
 * Get the API key for the current provider.
 */
export function getProviderApiKey(): string | undefined {
  const provider = getAPIProvider()
  switch (provider) {
    case 'openai':
      return process.env.OPENAI_API_KEY
    case 'gemini':
      return process.env.GEMINI_API_KEY
    case 'ollama':
      return process.env.OLLAMA_API_KEY // optional, Ollama doesn't require auth by default
    case 'anthropic':
    case 'bedrock':
    case 'vertex':
    case 'foundry':
      return process.env.ANTHROPIC_API_KEY
    default:
      return undefined
  }
}

export function getAPIProviderForStatsig(): AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS {
  return getAPIProvider() as AnalyticsMetadata_I_VERIFIED_THIS_IS_NOT_CODE_OR_FILEPATHS
}
