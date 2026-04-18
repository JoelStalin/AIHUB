import { CompactionEngine } from "./compaction/compactionEngine.ts";
import {
  ContextPacketBuilder,
  type BudgetConfig,
} from "./core/contextPacketBuilder.ts";
import { PromptTracker } from "./core/promptTracker.ts";
import { ConsistencyHintService } from "./precedents/consistencyHintService.ts";

export type ExtensionServices = {
  contextPacketBuilder: ContextPacketBuilder;
  compactionEngine: CompactionEngine;
  promptTracker: PromptTracker;
  consistencyHintService: ConsistencyHintService;
};

export function activate(): ExtensionServices {
  const compactionEngine = new CompactionEngine();
  const budget: BudgetConfig = {
    pendingTasks: 500,
    memoryFacts: 300,
    precedentHints: 300,
    conversationDelta: 900,
  };

  return {
    contextPacketBuilder: new ContextPacketBuilder(budget, compactionEngine),
    compactionEngine,
    promptTracker: new PromptTracker(),
    consistencyHintService: new ConsistencyHintService(),
  };
}

export function deactivate(): void {}
