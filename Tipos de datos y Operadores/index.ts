const totalCena= (120);
const totalBebidas= (18);
const totalGente= (7);

const cenaSinBebidas= (totalCena - totalBebidas);
const precioPorPersona= (cenaSinBebidas / totalGente).toFixed(2);

console.log("Hoy hemos ido a cenar por mi cumpleaños y la cena ha costado " + totalCena + "€" + ", pero voy a invitar a las bebidas, así que como han salido a " 
    + totalBebidas + "€, cada uno salimos a " + (precioPorPersona) + "€ por la cena.");