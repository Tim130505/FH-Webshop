"use strict";

function checkCartContent(){
    var deletebuttons = document.getElementsByClassName('btn')
    console.log(deletebuttons)
    for (var i = 0; i < deletebuttons.length; i++) {
        var button  = deletebuttons[i]
        button.addEventListener('click', function(event){
            var buttonClicked = event.target
            buttonClicked.parentElement.parentElement.parentElement.remove()
        })
        updateCartTotal()
    }
}

function updateCartTotal(){
    var cartItems = document.getElementsByClassName('cart-table')[0] //Erstes Element des Cart (Index 0)
    var cartRows = cartItems.getElementsByClassName('cart-row')
    console.log(cartRows)
    for (var i = 1; i < cartRows.length; i++){
        var total = 0
        var cartRow = cartRows[i]
        console.log(cartRow)
        var priceElement = cartRow.getElementsByClassName('cart_table_price')[0]
        var quantityElement = cartRow.getElementsByClassName('quantity')[0]
        
        var price = parseFloat(priceElement.innerText.replace('€', '' ).replace(',','.')) //Euro Zeichen wird entfernt und String wird in Float verwandelt ("," wird durch "." ersetzt)
        var quantity = quantityElement.value
        total = total + price * quantity
        var summary = document.getElementsByClassName("summary");
        var tbody = summary_table.getElementsByTagName("tbody")[0];
        var row = tbody.getElementsByTagName('tr')[0]
        console.log(total)
        
    }
    
    row.getElementsByTagName('td')[1].innerText = total + '€'
    console.log(total)


}

function remove_item(item){
    let table_items_with_quantity = JSON.parse(localStorage.getItem('table_items_with_quantity'));
    let index = parseInt(item.split('_')[1]);
    table_items_with_quantity.splice(index, 1);

    localStorage.setItem('table_items_with_quantity', JSON.stringify(table_items_with_quantity));

    document.getElementById(item).parentElement.parentElement.remove();

    if(document.getElementById('cart-items').rows.length === 0){
        let row = document.getElementById('cart-items').insertRow(-1);
        row.innerHTML = "<td colspan='3' id='leerer_warenkorb'>Der Warenkorb ist leer</td>";
        
        document.getElementById('cart-items').appendChild(row);
    }
    calculate_sum(table_items_with_quantity);

}

function change_quantity(item, quantity){
    let table_items_with_quantity = JSON.parse(localStorage.getItem('table_items_with_quantity'));
    let index = parseInt(item.split('_')[1]);
    table_items_with_quantity[index][1] = parseInt(quantity);

    if(table_items_with_quantity[index][1] === 0){
        remove_item(item);
    }

    localStorage.setItem('table_items_with_quantity', JSON.stringify(table_items_with_quantity));

    if(document.getElementById('cart-items').rows.length === 0){
        let row = document.getElementById('cart-items').insertRow(-1);
        row.innerHTML = "<td colspan='3' id='leerer_warenkorb'>Der Warenkorb ist leer</td>";
        
        document.getElementById('cart-items').appendChild(row);
    }
    calculate_sum(table_items_with_quantity);
}

function tableRow(row_data, quantity, index){
    const product_image_links = {
        'Hoodie': ['/bilder/Hoodie_Hochschul_Logo_Neu.png', "Hochschule Trier Hoodie"],
        'Frauenhoodie': ['/bilder/Hoodie_Frauen_Hochschule_Logo.png', 'Hochschule Trier Hoodie für Frauen'],
        'Kinderhoodie': ['/bilder/Hoodie_Kinder_Hochschule_Logo.png', 'Hochschule Trier Hoodie für Kinder'],
        'Tshirt': ['/bilder/T-Shirt_Hochschul_Logo_Neu.png', 'Hochschule Trier Tshirt'],
        'Mütze': ['bilder/Mütze_Groß_Hochschule_Logo.png', 'Hochschule Trier Mütze'],
        'Kappe': ['bilder/Cap_Hochschul_Logo_Neu.png', 'Hochschule Trier Kappe'],
        'Flasche': ['bilder/Flasche_Hochschul_Logo_Neu.png', 'Hochschule Trier Flasche']
    }
    console.log(row_data);
    const table_body = document.getElementById('cart-items');
    const row = table_body.insertRow(-1);
    row.className = "cart-row";
    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);
    const cell3 = row.insertCell(2);


    cell1.id = "cart-product"
    cell1.innerHTML = `
    <figure>
        <img src="${product_image_links[row_data[0]][0]}" alt="Produktbild von ${row_data[0][0]}" class="cart-image"></img>
        <figcaption>${product_image_links[row_data[0]][1]}<br>Größe: ${row_data[2]}<br>Farbe:${row_data[3]}</figcaption>
    </figure>
    `;
    cell2.className = "cart-quantity"
    cell2.innerHTML = `
    <input type="number" value="${quantity}" class="quantity" tabindex="1">
    <button class="delete_from_cart" id="delete_${index}" tabindex="1"><i class="fa fa-trash"></i></button>
    `;
    cell3.className = "cart-price"
    cell3.innerHTML = `${row_data[1]}€`

    document.getElementById(`delete_${index}`).addEventListener('click', function(){
        remove_item(`delete_${index}`);
    });

    document.getElementsByClassName('quantity')[index].addEventListener('change', function(){
        const new_quantity = document.getElementsByClassName('quantity')[index].value;
        change_quantity(`delete_${index}`, new_quantity);
    });


    table_body.appendChild(row)
}

function fillTable() {
    let cart = [];
    let table_items = [];
    let table_items_with_quantity = [];


    if (JSON.parse(localStorage.getItem('cart')).length !== 0) {
        cart = JSON.parse(localStorage.getItem('cart'));
        
    }

    if (localStorage.getItem('table_items_with_quantity') !== null) {
        table_items_with_quantity = JSON.parse(localStorage.getItem('table_items_with_quantity'));
        for(let i=0; i<table_items_with_quantity.length; i++){
            table_items.push(table_items_with_quantity[i][0]);
        }
    }

    for(let i=0; i<cart.length; i++){
        let exists = false;
        for(let j=0; j<table_items.length; j++){
            if(JSON.stringify(table_items[j]) === JSON.stringify(cart[i])){
                table_items_with_quantity[j][1] = table_items_with_quantity[j][1]+ 1;
                exists = true;
                break;
            }
        }
        if(!exists){
            table_items.push(cart[i]);
            table_items_with_quantity.push([cart[i], 1]);
        }
    }  

    for(let i=0; i<table_items_with_quantity.length; i++){
        if (table_items_with_quantity[i][1] === 0){
            table_items_with_quantity.splice(i, 1);
        }
    }

    localStorage.setItem('table_items_with_quantity', JSON.stringify(table_items_with_quantity));
    localStorage.setItem('cart', JSON.stringify([]));

    for(let i=0; i<table_items_with_quantity.length; i++){
        tableRow(table_items_with_quantity[i][0], table_items_with_quantity[i][1], i);
    }

    if(document.getElementById('cart-items').rows.length === 0){
        let row = document.getElementById('cart-items').insertRow(-1);
        row.innerHTML = "<td colspan='3' id='leerer_warenkorb'>Dein Warenkorb ist leer</td>";
        
        document.getElementById('cart-items').appendChild(row);
    }

    calculate_sum(table_items_with_quantity);


}

function openMenu() {
    if(document.getElementsByClassName('dropdown-menu')[0].style.display == 'block') {
        document.getElementsByClassName('dropdown-menu')[0].style.display = 'none';
        document.getElementsByClassName('dropdown-menu')[0].style.opacity = '0';
        document.getElementsByClassName('dropdown-menu')[0].style.visibility = 'hidden';
    }else {
        document.getElementsByClassName('dropdown-menu')[0].style.display = 'block';
        document.getElementsByClassName('dropdown-menu')[0].style.opacity = '1';
        document.getElementsByClassName('dropdown-menu')[0].style.visibility = 'visible';
    }
}

function calculate_sum(data){
    const table_elements = document.getElementsByClassName('cart-row');
    let sum = 0;
    let reduced_sum = 0;
    for(let i=0; i<table_elements.length-1; i++){
        let reduced_price = parseFloat(data[i][0][4]);
        reduced_sum += reduced_price;
        let price = parseFloat(document.getElementsByClassName('cart-price')[i].innerHTML);
        let quantity = parseInt(document.getElementsByClassName('quantity')[i].value);
        sum += quantity * price+reduced_price;
    }
    let total = sum - reduced_sum;

    document.getElementById('gesamtbetrag').innerHTML = sum.toFixed(2) + '€';
    document.getElementById('gesamtbetrag_collapsed').innerHTML = sum.toFixed(2) + '€';
    document.getElementById('reduzierter_betrag').innerHTML = reduced_sum.toFixed(2) + '€';
    document.getElementById('reduzierter_betrag_collapsed').innerHTML = reduced_sum.toFixed(2) + '€';
    document.getElementById('endbetrag').innerHTML = total.toFixed(2) + '€';
    document.getElementById('endbetrag_collapsed').innerHTML = total.toFixed(2) + '€';
    
}

function goto_checkout(){
    let table_items_with_quantity = JSON.parse(localStorage.getItem('table_items_with_quantity'));

    if(table_items_with_quantity.length === 0){
        alert('Dein Warenkorb ist leer');
        return;
    }else{
        window.location.href = 'checkout.html';
    }
}



var addToCartButtons = document.getElementsByClassName('addToCart')
console.log(addToCartButtons)

onclick = function() {
    if(this.event.target !== this.document.getElementById('dropdown') && this.document.getElementsByClassName('dropdown-menu')[0].style.display == 'block') {
        openMenu();
    }else if(this.event.target === this.document.getElementById('user_profile_button')) {
        openMenu();
    }
}

window.onload = function() {
    checkCartContent();
    variableSize();
    fillTable();
    window.addEventListener('resize', function() {
        variableSize();
    });
    onloading();

    document.getElementById('user_profile_button').addEventListener('keydown', function() {
        if(event.key == 'Enter') {
            openMenu();
        };
    });
}