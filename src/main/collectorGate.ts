/** How long an agent's start may wait for the telemetry collector. Binding a loopback port takes milliseconds. */
export const COLLECTOR_WAIT_MS = 5_000;

/**
 * Holds a Claude agent's start until the telemetry collector has tried to start once (#932). An agent only reports
 * its tokens when the collector's address is in its environment, and that cannot be added after it has started.
 *
 * It opens when the first try ends, well or badly, or COLLECTOR_WAIT_MS after the first agent began to wait. Then it
 * stays open, so a collector that never answers delays the app's first agents once and no agent after that.
 */
export class CollectorGate {
  private open!: () => void;
  private readonly opened = new Promise<void>((resolve) => { this.open = resolve; });
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly waitMs = COLLECTOR_WAIT_MS) {}

  /** The collector's first try is over. */
  settled(): void {
    if (this.timer) clearTimeout(this.timer);
    this.open();
  }

  ready(): Promise<void> {
    this.timer ??= setTimeout(this.open, this.waitMs);
    return this.opened;
  }
}
