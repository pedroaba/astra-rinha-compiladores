import type { Binary } from '../typing'

export class BinaryCommand {
  static execute(lhs: any, rhs: any, op: Binary['op']): any {
    switch (op) {
      case 'Add':
        return lhs + rhs
      case 'Sub':
        return lhs - rhs
      case 'Mul':
        return lhs * rhs
      case 'Div':
        return lhs / rhs
      case 'Rem':
        return lhs % rhs
      case 'Pow':
        return lhs ** rhs
      case 'Eq':
        return lhs === rhs
      case 'Neq':
        return lhs !== rhs
      case 'Gt':
        return lhs > rhs
      case 'Gte':
        return lhs >= rhs
      case 'Lt':
        return lhs < rhs
      case 'Lte':
        return lhs <= rhs
      case 'And':
        return lhs && rhs
      case 'Or':
        return lhs || rhs
      default:
        throw new Error(`Unknown binary operation: ${op}`)
    }
  }
}
