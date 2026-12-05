export interface State {
  name: string;
  /** 2-letter code, e.g. "MH" */
  code: string;
  capital: string;
  type: "state" | "ut";
}

/**
 * All 28 states and 8 union territories of India.
 *
 * TODO: Empty for now. See GitHub issue #21 and CONTRIBUTING.md.
 *
 * @example
 *   STATES.length // 36
 *   STATES.find(s => s.code === "MH") // { name: "Maharashtra", code: "MH", capital: "Mumbai", type: "state" }
 */
export const STATES: State[] = [];
