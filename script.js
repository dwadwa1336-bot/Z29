document.getElementById('orderBtn').addEventListener('click', function() {
    const sizePrice = parseFloat(document.getElementById('size').value);
    const quantity = parseInt(document.getElementById('quantity').value);
    const address = document.getElementById('address').value.trim();
    const resultDiv = document.getElementById('result');

    if (isNaN(quantity) || quantity <= 0) {
        resultDiv.style.backgroundColor = "#f8d7da";
        resultDiv.style.color = "#721c24";
        resultDiv.textContent = "Błąd: Ilość pizz musi być większa od 0!";
        resultDiv.style.display = "block";
        return; 
    }

    if (address === "") {
        resultDiv.style.backgroundColor = "#f8d7da";
        resultDiv.style.color = "#721c24";
        resultDiv.textContent = "Błąd: Adres dostawy nie może być pusty!";
        resultDiv.style.display = "block";
        return; 
    }

    let toppingsPrice = 0;
    const checkboxes = document.querySelectorAll('.topping');
    
    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) {
            toppingsPrice += parseFloat(checkboxes[i].value);
        }
    }

    const totalPrice = (sizePrice + toppingsPrice) * quantity;

    resultDiv.style.backgroundColor = "#d4edda";
    resultDiv.style.color = "#155724";
    resultDiv.textContent = "Twoje zamówienie kosztuje " + totalPrice + " zł, dostarczymy je na adres " + address + ".";
    resultDiv.style.display = "block";
});