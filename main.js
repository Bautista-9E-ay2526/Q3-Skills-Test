function calculateTotal(){
    const ADMIN_FEE = 50.00;
    const TT_Price = 250.00;

    let qty = Number(document.getElementById("QUAN").value);
    let subtotal = qty * TT_Price;
    let total = subtotal + ADMIN_FEE;

    document.getElementById("SAB").value = subtotal.toFixed(2);
    document.getElementById("TOT").value = total.toFixed(2);
}