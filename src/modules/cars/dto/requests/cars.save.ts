// DTO запроса на создание машины (приходит от клиента)
class CarsSaveDto{

brand: string;  // Марка
model: string;  // Модель
year: number;   // Год выпуска
vin: string;    // VIN (уникальный)
color: string;  // Цвет
}
export { CarsSaveDto };