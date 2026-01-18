import type { ReturnValue } from '../typing'

export class PrintCommand {
  static execute(value: ReturnValue): void {
    console.log(value)
  }
}
