/**
 * (extra) ROLE: Proxy (a VIRTUAL proxy, also called lazy initialization).
 * The heavy report object is created only on the first call to render(),
 * not when the proxy is created.
 */
class HeavyReport {
  constructor(name) {
    console.log(`  (loading the big "${name}" report from disk...)`);
    this.name = name;
  }

  render() {
    return `Report "${this.name}" rendered`;
  }
}

export class LazyReportProxy {
  #name;
  #real = null;

  constructor(name) {
    this.#name = name; // cheap: nothing is loaded yet
  }

  render() {
    this.#real ??= new HeavyReport(this.#name); // create on first use only
    return this.#real.render();
  }
}
