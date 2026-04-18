import { CompactionEngine } from "../compaction/compactionEngine";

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
  budgetTotal: number;
  budgetUsed: number;
};

export class ContextPacketBuilder {
  constructor(
    private readonly budget: BudgetConfig,
    private readonly compactionEngine: CompactionEngine = new CompactionEngine(),
  ) {}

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

    const budgetUsed =
      blocks.pendingTasks.length +
      blocks.memoryFacts.length +
      blocks.precedentHints.length +
      blocks.conversationDelta.length;

    return {
      blocks,
      budgetTotal:
        this.budget.pendingTasks +
        this.budget.memoryFacts +
        this.budget.precedentHints +
        this.budget.conversationDelta,
      budgetUsed,
    };
  }

  private fit(items: string[], limit: number): string[] {
    if (items.length <= limit) {
      return items;
    }
    return this.compactionEngine.microcompact(items, limit);
  }
}
