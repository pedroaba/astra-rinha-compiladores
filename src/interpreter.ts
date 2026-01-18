import { BinaryCommand } from './cmd/binary'
import { PrintCommand } from './cmd/print'
import type { ClosureFunction, File, ReturnValue, Term } from './typing'

export class Interpreter {
  constructor(private readonly program: File) {}

  interpret(): any {
    const { expression, name } = this.program

    console.log(`Running program ${name}...`)

    const stack = new Map<string, ReturnValue>()
    this.evaluate(expression, stack)
  }

  private evaluate<T = ReturnValue>(
    expression: any,
    stack: Map<string, ReturnValue>,
  ): T | undefined {
    switch (expression.kind) {
      case 'Print':
        PrintCommand.execute(this.evaluate(expression.value, stack))
        break
      case 'Str':
        return expression.value
      case 'Int':
        return expression.value
      case 'Bool':
        return expression.value
      case 'Binary':
        const rhsValue = this.evaluate(expression.rhs, stack)
        const lhsValue = this.evaluate(expression.lhs, stack)
        return BinaryCommand.execute(lhsValue, rhsValue, expression.op)
      case 'Let':
        stack.set(expression.name.text, this.evaluate(expression.value, stack))
        return this.evaluate(expression.next, stack)
      case 'Call':
        const newStack = new Map<string, ReturnValue>(stack)
        const callee = this.evaluate<ClosureFunction>(expression.callee, stack)

        if (!callee) {
          throw new Error(
            `Callee not found: ${expression.callee.text} 
            location: ${expression.callee.location?.filename}:${expression.callee.location?.start}-${expression.callee.location?.end}`,
          )
        }

        expression.arguments.forEach(
          (argument: Term, argumentIndex: number) => {
            newStack.set(
              callee.parameters[argumentIndex]?.text ?? '',
              this.evaluate(argument, stack),
            )
          },
        )

        return this.evaluate(callee?.body, newStack)
      case 'Function':
        return {
          body: expression.value,
          parameters: expression.parameters,
          stack: new Map<string, ReturnValue>(),
        } as T
      case 'If':
        const conditionValue = this.evaluate(expression.condition, stack)
        if (conditionValue) {
          return this.evaluate(expression.then, stack)
        } else {
          return this.evaluate(expression.otherwise, stack)
        }
      case 'Var':
        const varname = expression.text
        return stack.get(varname) as T
      default:
        throw new Error(
          `Unknown expression kind: ${expression.kind} 
            location: ${expression.location?.filename}:${expression.location?.start}-${expression.location?.end}
            value: ${JSON.stringify(expression.value)}`,
        )
    }
  }
}
