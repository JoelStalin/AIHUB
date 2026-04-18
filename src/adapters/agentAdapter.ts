export type CapturedConversation = {
  sourceAgent: "copilot" | "cursor" | "chatgpt" | "manual_import";
  title?: string;
  messages: Array<{ role: string; content: string }>;
};

export interface AgentAdapter {
  capture(): Promise<CapturedConversation>;
}

export class StubAgentAdapter implements AgentAdapter {
  private readonly sourceAgent: CapturedConversation["sourceAgent"];

  constructor(sourceAgent: CapturedConversation["sourceAgent"]) {
    this.sourceAgent = sourceAgent;
  }

  async capture(): Promise<CapturedConversation> {
    return {
      sourceAgent: this.sourceAgent,
      title: "stub-capture",
      messages: [],
    };
  }
}
