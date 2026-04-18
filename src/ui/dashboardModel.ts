import { PromptTracker, type PromptEpic } from "../core/promptTracker.ts";

export type DashboardState = {
  overallProgress: number;
  tokenSavingsRatio: number;
};

export class DashboardModel {
  private readonly tracker: PromptTracker;

  constructor(tracker: PromptTracker = new PromptTracker()) {
    this.tracker = tracker;
  }

  build(epics: PromptEpic[], tokensBaseline: number, tokensOptimized: number): DashboardState {
    const overallProgress = this.tracker.progress(epics);
    const rawSavings = tokensBaseline > 0 ? 1 - tokensOptimized / tokensBaseline : 0;
    const clampedSavings = Math.min(1, Math.max(0, rawSavings));
    const tokenSavingsRatio = Number(clampedSavings.toFixed(4));

    return {
      overallProgress,
      tokenSavingsRatio,
    };
  }
}
