import { randomUUID } from 'node:crypto';
import type {
    NewTransaction,
    Transaction
} from '../models/transaction.js';

const transactions = new Map<string, Transaction>();

export const saveTransaction = (data: NewTransaction): Transaction => {
    const id = randomUUID();
    const transaction = {
        ...data,
        id
    };
    transactions.set(id, transaction);

    return transaction;
};

export const findTransactionById = (id: string): Transaction | undefined => {
    return transactions.get(id);
};

export const findAllTransactions = (): Transaction[] => {
    return Array.from(transactions.values());
};

export const updateTransaction = (
    id: string,
    data: NewTransaction
): Transaction | undefined => {

    const existingTransaction = transactions.get(id);

    if (!existingTransaction) {
        return undefined;
    }

    const updatedTransaction: Transaction = {
        ...data,
        id: existingTransaction.id
    };

    transactions.set(id, updatedTransaction);

    return updatedTransaction;
};


export const deleteTransaction = (id: string): boolean => {
    return transactions.delete(id);
};

