let eventName = 'ჯაზის საღამო';
let city = 'თბილისი';
let date = '14 ივნისი';
let ticketPrice = 45;
let tickets = 3;

const ticket = `${eventName} — ${city}
თარიღი: ${date}
ბილეთი: ${tickets} × ${ticketPrice}
სულ: ${tickets * ticketPrice} ლარი`

console.log(ticket);

