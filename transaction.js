export class Transaction {
    #amount;
    #description;
    #isCompleted;
    
    static #instances = new Set();

    constructor(amount = 0, description = "Новая транзакция", isCompleted = false) {
        this.#amount = amount;
        this.#description = description;
        this.#isCompleted = isCompleted;
        Transaction.#instances.add(this);
    }

    get amount() {
        return this.#amount;
    }

    get description() {
        return this.#description;
    }

    get isCompleted() {
        return this.#isCompleted;
    }

    set amount(value) {
        if (typeof value === 'number' && !isNaN(value)) {
            this.#amount = value;
        } else {
            console.error('Сумма должна быть числом');
        }
    }

    set description(value) {
        if (typeof value === 'string' && value.trim() !== '') {
            this.#description = value;
        } else {
            console.error('Описание не может быть пустым');
        }
    }

    set isCompleted(value) {
        if (typeof value === 'boolean') {
            this.#isCompleted = value;
        } else {
            console.error('Статус должен быть булевым значением');
        }
    }

    // Публичные методы
    show() {
        console.log('=== Информация о транзакции ===');
        console.log(`Сумма: ${this.#amount}`);
        console.log(`Описание: ${this.#description}`);
        console.log(`Завершена: ${this.#isCompleted}`);
        console.log(`Хэш: ${this.#calculateHash()}`);
        console.log('================================');
    }

    delete() {
    if (Transaction.#instances.has(this)) {
        Transaction.#instances.delete(this);
        // Обнуляем ссылки
        this.#amount = null;
        this.#description = null;
        this.#isCompleted = null;
        console.log('Транзакция удалена');
        return true;
    }
    return false;
}

    copy() {
        return this;
    }

    // Условно-приватный метод
    #calculateHash() {
        return `TX_${this.#description.substring(0, 3).toUpperCase()}_${Math.abs(this.#amount)}_${Date.now().toString().slice(-6)}`;
    }

    // Статический метод
    static clone(transaction) {
        return new Transaction(transaction.#amount, transaction.#description, transaction.#isCompleted);
    }

    // Статический метод для получения количества экземпляров
    static getInstanceCount() {
        return Transaction.#instances.size;
    }
}