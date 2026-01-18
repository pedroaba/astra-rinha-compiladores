export type Location = {
  start: number
  end: number
  filename: string
}

export type Val<T, TName extends string> = {
  kind: TName
  value: T
  location: Location
}

export type Expression = {
  kind: string
  value: Term
  location: Location
}

export type Str = Val<string, 'Str'>
export type Int = Val<number, 'Int'>
export type Bool = Val<boolean, 'Bool'>
export type Print = Val<Expression, 'Print'>

export type BinaryOp =
  | 'Add'
  | 'Sub'
  | 'Mul'
  | 'Div'
  | 'Rem'
  | 'Pow'
  | 'Eq'
  | 'Neq'
  | 'Gt'
  | 'Gte'
  | 'Lt'
  | 'Lte'
  | 'And'
  | 'Or'

export type Binary = {
  kind: 'Binary'
  lhs: Term
  rhs: Term
  op: BinaryOp
  location: Location
}

export type Parameter = {
  text: string
  location: Location
}

export type Let = {
  kind: 'Let'
  name: Parameter
  value: Term
  next: Term
  location: Location
}

export type Var = {
  kind: 'Var'
  text: string
  location: Location
}

export type Callee = {
  kind: 'Callee'
  text: string
  location: Location
}

export type Call = {
  kind: 'Call'
  callee: Callee
  arguments: Term[]
  location: Location
}

export type Function = {
  kind: 'Function'
  parameters: Parameter[]
  value: Term
}

export type If = {
  kind: 'If'
  condition: Term
  then: Term
  otherwise: Term
  location: Location
}

export type Term = Str | Int | Bool | Print | Binary | Let

export type File = {
  name: string
  expression: Term
  location: Location
}

export type ClosureFunction = {
  parameters: Parameter[]
  body: Term
  stack: Map<string, ReturnValue>
}

export type ReturnValue = string | number | boolean | ClosureFunction | void
