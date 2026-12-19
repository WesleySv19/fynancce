import {
    saveTransaction,
    findTransactionById,
    findAllTransactions,
    updateTransaction,
    deleteTransaction
} from "./transaction-repository.js";


// ========================================
// 01 - CREATE
// ========================================

console.log('\n--- CREATE ---');

const transaction = saveTransaction({
    amount: -5000,
    description: 'Grocery shopping',
    categoryId: 'food',
    date: '2026-12-09'
});

const transaction2 = saveTransaction({
    amount: -5000,
    description: 'Clothing',
    categoryId: 'apparel',
    date: '2026-12-09'
});

console.log('Registered transaction:', transaction);
console.log('Registered transaction:', transaction2);
console.log('Total transactions:', findAllTransactions().length);


// ========================================
// 02 - READ
// ========================================

console.log('\n--- READ ---');

console.log('Found transaction:', findTransactionById(transaction.id));
console.log('All transactions:', findAllTransactions());


// ========================================
// 03 - UPDATE
// ========================================

console.log('\n--- UPDATE ---');

console.log('Transactions before update:', findAllTransactions().length);

const updatedTransaction = updateTransaction(transaction.id, {
    amount: -6000,
    description: 'Updated grocery shopping',
    categoryId: 'food',
    date: '2026-12-10'
});

console.log('Updated transaction:', updatedTransaction);

console.log('Found after update:', findTransactionById(transaction.id));

console.log('Same ID:', transaction.id === updatedTransaction?.id);

console.log('Non-existent transaction:', updateTransaction('non-existent-id', {
    amount: -7000,
    description: 'Non-existent transaction',
    categoryId: 'food',
    date: '2026-12-11'
}));

console.log('Transactions after update:', findAllTransactions().length);


// ========================================
// 04 - DELETE
// ========================================

console.log('\n--- DELETE ---');

console.log('Transactions before deletion:', findAllTransactions().length);

const deletedTransaction = deleteTransaction(transaction.id);

console.log('Deleted transaction:', deletedTransaction);
console.log('Transaction after deletion:', findTransactionById(transaction.id));
console.log('Transactions after deletion:', findAllTransactions().length);

console.log('Second deletion attempt:', deleteTransaction(transaction.id));