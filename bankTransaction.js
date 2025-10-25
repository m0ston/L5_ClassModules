import { Transaction } from './transaction.js';

export class BankTransaction extends Transaction {
    #bankName;

    constructor(amount = 0, description = "Банковская транзакция", isCompleted = false, bankName = "Неизвестный банк") {
        super(amount, description, isCompleted);
        this.#bankName = bankName;
    }

    // Геттер для bankName
    get bankName() {
        return this.#bankName;
    }

    // Сеттер для bankName
    set bankName(value) {
        if (typeof value === 'string' && value.trim() !== '') {
            this.#bankName = value;
        } else {
            console.error('Название банка не может быть пустым');
        }
    }

    // Переопределяем метод show
    show() {
        console.log('=== Информация о банковской транзакции ===');
        console.log(`Сумма: ${this.amount}`);
        console.log(`Описание: ${this.description}`);
        console.log(`Завершена: ${this.isCompleted}`);
        console.log(`Банк: ${this.#bankName}`);
        console.log('===========================================');
    }

    // Переопределяем метод delete
    delete() {
    const result = super.delete();
    if (result) {
        this.#bankName = null;
        console.log('Банковская транзакция полностью удалена');
    }
    return result;
}

    // Переопределяем метод copy
    copy() {
        const copy = super.copy();
        console.log('Создана ссылка на банковскую транзакцию');
        return copy;
    }

    // Статический метод clone для банковской транзакции
    static clone(transaction) {
        return new BankTransaction(
            transaction.amount,
            transaction.description,
            transaction.isCompleted,
            transaction.bankName
        );
    }

    // Новый метод для банковской транзакции
    processTransaction() {
        this.isCompleted = true;
        console.log(`Транзакция в банке ${this.#bankName} обработана`);
    }
}