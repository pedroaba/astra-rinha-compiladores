import { Interpreter } from './src/interpreter'
import type { File } from './src/typing'

const file = Bun.argv.at(-1)
if (!file) {
  console.error('No file provided')
  process.exit(1)
}

const program = await Bun.file(file).json()

const interpreter = new Interpreter(program as unknown as File)
interpreter.interpret()
