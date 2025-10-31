export class Logger {
  static info(msg: string, ...args: unknown[]) {
    console.log(`[INFO] ${msg}`, ...args);
  }
  static warn(msg: string, ...args: unknown[]) {
    console.warn(`[WARN] ${msg}`, ...args);
  }
  static error(msg: string, ...args: unknown[]) {
    console.error(`[ERROR] ${msg}`, ...args);
  }
}
