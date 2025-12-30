import { Injectable } from '@nestjs/common';
import { Parser } from 'expr-eval';
import { CostingRule } from '@printops/shared';

@Injectable()
export class RulesService {
  private parser: Parser;

  constructor() {
    this.parser = new Parser({
      operators: {
        add: true,
        concatenate: false,
        conditional: false,
        divide: true,
        factorial: false,
        multiply: true,
        power: true,
        remainder: true,
        subtract: true,
        logical: true,
        comparison: true,
        in: false,
        assignment: false
      }
    });
  }

  evaluateRules(rules: CostingRule[], context: Record<string, number>) {
    const results: Record<string, number> = { ...context };
    const safeContext = {
      ...context,
      max: Math.max,
      min: Math.min,
      abs: Math.abs,
      round: Math.round
    } as Record<string, number | ((...args: number[]) => number)>;

    for (const rule of rules) {
      if (rule.when) {
        const condition = this.parser.evaluate(rule.when, safeContext as Record<string, number>);
        if (!condition) {
          continue;
        }
      }
      for (const compute of rule.compute) {
        const value = this.parser.evaluate(compute.formula, {
          ...safeContext,
          ...results
        } as Record<string, number>);
        results[compute.target] = Number(value);
      }
    }

    return results;
  }
}
