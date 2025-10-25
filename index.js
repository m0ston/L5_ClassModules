import { BankTransaction } from './bankTransaction.js';

// Создаем массив из 2 экземпляров класса с разными значениями
const transactions = [
    new BankTransaction(1500, "Зарплата", true, "Сбербанк"),
    new BankTransaction(-500, "Оплата услуг", false, "Тинькофф")
];

// Вызываем метод show для обоих экземпляров
console.log('Демонстрация работы с банковскими транзакциями:');
console.log('');

transactions[0].show();
transactions[1].show();

// Демонстрация дополнительных возможностей
console.log('');
console.log('Дополнительные операции:');

// Демонстрация работы геттеров и сеттеров
console.log('Изменение суммы второй транзакции:');
transactions[1].amount = -750;
transactions[1].show();

// Демонстрация обработки транзакции
console.log('Обработка второй транзакции:');
transactions[1].processTransaction();
transactions[1].show();

// Демонстрация копирования
console.log('Создание копии транзакции:');
const copiedTransaction = transactions[0].copy();
console.log('Ссылка на оригинал:', copiedTransaction === transactions[0]);

// Демонстрация клонирования
console.log('Создание клона транзакции:');
const clonedTransaction = BankTransaction.clone(transactions[0]);
console.log('Клон идентичен оригиналу:', clonedTransaction === transactions[0]);
clonedTransaction.show();

// Демонстрация работы с массивом
console.log('Все транзакции в массиве:');
transactions.forEach((transaction, index) => {
    console.log(`Транзакция ${index + 1}:`);
    transaction.show();
});