


function footerRelocate() {
    document.getElementsByTagName('footer')[0].style.position = 'absolute';
    document.getElementsByTagName('footer')[0].style.bottom = '0';
    document.getElementsByTagName('footer')[0].style.width = '100%';
    document.getElementsByTagName('footer')[0].style.display = 'flex';
    document.getElementsByTagName('footer')[0].style.height = 'fit-content';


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

function sendBack() {
    let current_user = String();

    if(sessionStorage.getItem('current_user') !== null) {
        current_user = JSON.parse(sessionStorage.getItem('current_user'));
    }else {
        current_user = 'Gast';
        sessionStorage.setItem('current_user', JSON.stringify(current_user));
    }

    if(localStorage.getItem('"'+current_user+'"') !== null) {
        recently_bought = JSON.parse(localStorage.getItem('"'+current_user+'"'));
        current_user = '"'+current_user+'"';
    }else if(localStorage.getItem(current_user) !== null) {
        recently_bought = JSON.parse(localStorage.getItem(current_user));
    }

    let index = this.event.target.parentElement.parentElement.id;

    recently_bought.splice(index, 1);

    localStorage.setItem(current_user, JSON.stringify(recently_bought));

    console.log(index);

    window.location.reload();

}

function createRow(product, quantity, date, index) {
    let table = document.getElementById('ordersTable');
    let row = table.insertRow(-1);
    let cell1 = row.insertCell(0);
    let cell2 = row.insertCell(1);
    let cell3 = row.insertCell(2);
    let cell4 = row.insertCell(3);
    let cell5 = row.insertCell(4);
    let cell6 = row.insertCell(5);
    let cell7 = row.insertCell(6);
    row.id = index;

    let new_date = new Date(date);
    const current_date = new Date();

    index = ("0000" + index).slice(-5);

    cell1.innerHTML = index;
    cell2.innerHTML = new_date.toLocaleDateString();
    cell3.innerHTML = product[0];
    cell4.innerHTML = quantity;
    cell5.innerHTML = product[1]+' €';

    if(new_date.getDay()-current_date.getDay() < 2) {
        cell6.innerHTML = 'In Bearbeitung';
    }else if(new_date.getDay()-current_date.getDay() < 5) {
        cell6.innerHTML = 'Versandt';
    }else if(new_date.getDay()-current_date.getDay() > 5) {
        cell6.innerHTML = 'Geliefert';
    }

    cell7.innerHTML = '<a onclick="sendBack()" class="ruecksendungen_btn">Zurücksenden</a>';
}

function fillBoughtTable() {
    let recently_bought = [];
    let current_user = String();

    console.log(localStorage);

    if(sessionStorage.getItem('current_user') !== null) {
        current_user = JSON.parse(sessionStorage.getItem('current_user'));
    }else {
        current_user = 'Gast';
        sessionStorage.setItem('current_user', JSON.stringify(current_user));
    }

    if(localStorage.getItem('"'+current_user+'"') !== null) {
        recently_bought = JSON.parse(localStorage.getItem('"'+current_user+'"'));
    }else if(localStorage.getItem(current_user) !== null) {
        recently_bought = JSON.parse(localStorage.getItem(current_user));
    }
    
    for(let i=recently_bought.length-1; i>0; i--){
        createRow(recently_bought[i][0], recently_bought[i][1], recently_bought[i][2], i);
    };

    console.log(recently_bought.length);

    if(document.getElementById('ordersTable').rows.length === 1) {
        let row = document.getElementById('ordersTable').insertRow(-1);
        row.innerHTML = "<td colspan='7' id='leerer_warenkorb'>Keine Bestellungen vorhanden</td>";
        document.getElementById('ordersTable').appendChild(row);
    }else if(document.getElementById('ordersTable').rows.length > 5) {
        document.getElementsByTagName('footer')[0].style.position = 'relative';
    }
}

onclick = function() {
    if(this.event.target !== this.document.getElementById('dropdown') && this.document.getElementsByClassName('dropdown-menu')[0].style.display == 'block') {
        openMenu();
    }else if(this.event.target === this.document.getElementById('user_profile_button')) {
        openMenu();
    }
}

onload = function() {
    footerRelocate();
    variableSize();
    document.getElementById('hamburgerButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedCloseButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedMenuListUl').addEventListener('click', function() {
        collapsedMenu();
    });


    document.getElementById('user_profile_button').addEventListener('keydown', function() {
        if(event.key == 'Enter') {
            openMenu();
        };
    });
    fillBoughtTable();
}