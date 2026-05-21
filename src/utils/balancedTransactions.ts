import type {Transaction} from '../server.ts';

export function getBalance(statements:Transaction[]) {
  const balance = statements.reduce((acc, statement) => 
    statement.operation === "credit" ? acc + statement.amount : acc - statement.amount,0);
  return balance;
}