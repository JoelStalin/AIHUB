import { CompactionEngine } from "../compaction/compactionEngine.ts";

export type BudgetConfig = {
  pendingTasks: number;
  memoryFacts: number;
  precedentHints: number;
  conversationDelta: number;
};

export type ContextInput = {
  pendingTasks: string[];
  memoryFacts: string[];
  precedentHints: string[];
  conversationDelta: string[];
};

export type ContextPacket = {
  blocks: ContextInput;
  itemBudgetTotal: number;
  itemBudgetUsed: number;
};

export class ContextPacketBuilder {
  private readonly budget: BudgetConfig;
  private readonly compactionEngine: CompactionEngine;

  constructor(
    budget: BudgetConfig,
    compactionEngine: CompactionEngine = new CompactionEngine(),
  ) {
    this.budget = budget;
    this.compactionEngine = compactionEngine;
  }

  build(input: ContextInput): ContextPacket {
    const blocks: ContextInput = {
      pendingTasks: this.fit(input.pendingTasks, this.budget.pendingTasks),
      memoryFacts: this.fit(input.memoryFacts, this.budget.memoryFacts),
      precedentHints: this.fit(input.precedentHints, this.budget.precedentHints),
      conversationDelta: this.fit(
        input.conversationDelta,
        this.budget.conversationDelta,
      ),
    };

    const itemBudgetUsed =
      blocks.pendingTasks.length +
      blocks.memoryFacts.length +
      blocks.precedentHints.length +
      blocks.conversationDelta.length;

    return {
      blocks,
      itemBudgetTotal:
        this.budget.pendingTasks +
        this.budget.memoryFacts +
        this.budget.precedentHints +
        this.budget.conversationDelta,
      itemBudgetUsed,
    };
  }

  private fit(items: string[], limit: number): string[] {
    if (items.length <= limit) {
      return items;
    }
    return this.compactionEngine.microcompact(items, limit);
  }
}
