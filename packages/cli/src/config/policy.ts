/**
 * @license
 * Copyright 2025 Google LLC
 * SPDX-License-Identifier: Apache-2.0
 */

import type { MessageBus } from '../../../core/src/confirmation-bus/message-bus.js';
import type { ApprovalMode } from '../../../core/src/index.js';
import { createPolicyUpdater as createCorePolicyUpdater } from '../../../core/src/policy/config.js';
import type { PolicyEngine } from '../../../core/src/policy/policy-engine.js';
import type { PolicyEngineConfig, PolicySettings } from '../../../core/src/policy/types.js';
import { type Settings } from './settings.js';

export async function createPolicyEngineConfig(
  settings: Settings,
  approvalMode: ApprovalMode,
): Promise<PolicyEngineConfig> {
  // Explicitly construct PolicySettings from Settings to ensure type safety
  // and avoid accidental leakage of other settings properties.
  const policySettings: PolicySettings = {
    mcp: settings.mcp,
    tools: settings.tools,
    mcpServers: settings.mcpServers,
  };

  return createCorePolicyEngineConfig(policySettings, approvalMode);
}

export function createPolicyUpdater(
  policyEngine: PolicyEngine,
  messageBus: MessageBus,
) {
  return createCorePolicyUpdater(policyEngine, messageBus);
}
