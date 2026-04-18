import { PromptTracker, type PromptEpic } from "../core/promptTracker";

export type DashboardState = {
  overallProgress: number;
  tokenSavingsRatio: number;
};

export class DashboardModel {
  constructor(private readonly tracker: PromptTracker = new PromptTracker()) {}

  build(epics: PromptEpic[], tokensBaseline: number, tokensOptimized: number): DashboardState {
    const overallProgress = this.tracker.progress(epics);
    const tokenSavingsRatio =
      tokensBaseline > 0 ? Number((1 - tokensOptimized / tokensBaseline).toFixed(4)) : 0;

    return {
      overallProgress,
      tokenSavingsRatio,
    };
  }
}
