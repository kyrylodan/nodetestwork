# NodeTestWork — AutoRia Clone (Node.js)

## Опис

Цей проєкт — бекенд для AutoRia-подібного сервісу продажу автомобілів.  
Реалізовано:
- Створення авто з лімітом для акаунтів `basic`
- Конвертація цін у USD, EUR та UAH через API ПриватБанку
- Завантаження та видалення фото авто
- Статистика по авто
- Редагування опису авто з лімітом на 3 рази

## Технології

- Node.js 
- MongoDB (Mongoose)
- AWS S3 (для фото)
- Axios (для курсів валют)
- Git + GitHub

## Установка та запуск локально

1. Клонуємо репозиторій:

```bash
git clone https://github.com/kyrylodan/nodetestwork.git
cd nodetestwork