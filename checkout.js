"use strict";

function footerRelocate() {
    document.getElementsByTagName('footer')[0].style.position = 'absolute';
    document.getElementsByTagName('footer')[0].style.bottom = '0';
    document.getElementsByTagName('footer')[0].style.width = '100%';
    document.getElementsByTagName('footer')[0].style.display = 'flex';
    document.getElementsByTagName('footer')[0].style.height = 'fit-content';


};

function selectRechnung() { 
    document.getElementById('rechnung_button').style.borderColor = 'rgb(239, 116, 4)';
    document.getElementById('rechnung_button').style.borderWidth = '5px';

    document.getElementById('paypal_button').style = 'initial';
    document.getElementById('credit_card_button').style = 'initial';

}

function selectPaypal() {
    document.getElementById('paypal_button').style.borderColor = 'rgb(239, 116, 4)';
    document.getElementById('paypal_button').style.borderWidth = '5px';

    document.getElementById('rechnung_button').style = 'initial';
    document.getElementById('credit_card_button').style = 'initial';

}

function selectKreditkarte() {
    document.getElementById('credit_card_button').style.borderColor = 'rgb(239, 116, 4)';
    document.getElementById('credit_card_button').style.borderWidth = '5px';

    document.getElementById('paypal_button').style = 'initial';
    document.getElementById('rechnung_button').style = 'initial';

}

function checkout_process() {

    if(sessionStorage.getItem('current_user') === null) {
        let current_user = 'Gast';
        sessionStorage.setItem(current_user, JSON.stringify(current_user));
    }

    let current_user = sessionStorage.getItem('current_user');

    let items_with_quantity = JSON.parse(localStorage.getItem('table_items_with_quantity'));
    localStorage.setItem('table_items_with_quantity', JSON.stringify([]));

    let current_date = new Date();

    for(let i=0; i<items_with_quantity.length; i++) {
        items_with_quantity[i].push(current_date);
    }

    if(localStorage.getItem(current_user) === null) {
        localStorage.setItem(current_user, JSON.stringify(items_with_quantity));
    }else {
        let current_user_items = JSON.parse(localStorage.getItem(current_user));
        for(let i=0; i<items_with_quantity.length; i++) {
            current_user_items.push(items_with_quantity[i]);
        }
        localStorage.setItem(current_user, JSON.stringify(current_user_items));
    }

    console.log(localStorage.getItem(current_user));

    document.getElementsByTagName('main')[0].innerHTML = '<h1>Vielen Dank für Ihren Einkauf! Sie werden gleich zurück geleitet</h1>';

    setTimeout(function() {
        window.location.href = 'index.html';
    }, 3000);  
}

function final_checkout() {


    if(document.getElementById('rechnung_button').style.borderColor === 'rgb(239, 116, 4)') {
        checkout_process();
    }else if(document.getElementById('paypal_button').style.borderColor === 'rgb(239, 116, 4)') {
        checkout_process();
    }else if(document.getElementById('credit_card_button').style.borderColor === 'rgb(239, 116, 4)' ) {
        checkout_process();
    }else {
        alert('Bitte wählen Sie eine Zahlungsart aus.');
    };

}

function variableSizeCheckout() {
    if(window.innerWidth < 800) {
        document.getElementById('payment_methods').style.flexDirection = 'column';
        document.getElementsByClassName('payment_method')[0].style.width = '25vw';
        document.getElementsByClassName('payment_method')[1].style.width = '25vw';
        document.getElementsByClassName('payment_method')[2].style.width = '25vw';

    }else if(window.innerWidth < 1300) {
        document.getElementById('payment_methods').style.flexDirection = 'column';
        document.getElementsByClassName('payment_method')[0].style.width = '11vw';
        document.getElementsByClassName('payment_method')[1].style.width = '11vw';
        document.getElementsByClassName('payment_method')[2].style.width = '11vw';

    }else if(window.innerWidth > 1300) {
        document.getElementById('payment_methods').style.flexDirection = 'row';
    }

}

function variableSizeFooterCheckout() {

    let footer_distance_bottom = document.getElementsByTagName('footer')[0].getBoundingClientRect().bottom;
    let window_height = window.innerHeight;

    if(footer_distance_bottom-window_height < 0) {
        document.getElementsByTagName('footer')[0].style.position = 'fixed';
        document.getElementsByTagName('footer')[0].style.bottom = '0';
    }
    
    let footer_distance_top = document.getElementsByTagName('footer')[0].getBoundingClientRect().top;
    let button_distance_bottom = document.getElementById('checkout_button').getBoundingClientRect().bottom;

    if(footer_distance_top-button_distance_bottom < 0) {
        document.getElementsByTagName('footer')[0].style.position = 'relative';
        document.getElementsByTagName('footer')[0].style.bottom = 'initial';
    }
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

onclick = function() {
    if(this.event.target !== this.document.getElementById('dropdown') && this.document.getElementsByClassName('dropdown-menu')[0].style.display == 'block') {
        openMenu();
    }else if(this.event.target === this.document.getElementById('user_profile_button')) {
        openMenu();
    }
}

onload = function() {
    variableSize();
    variableSizeCheckout(); 
    footerRelocate();
    variableSizeFooterCheckout();
    document.getElementById('hamburgerButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedCloseButton').addEventListener('click', function() {
        collapsedMenu();
    });

    document.getElementById('collapsedMenuListUl').addEventListener('click', function() {
        collapsedMenu();
    });
    window.addEventListener('resize', function() {
        variableSizeCheckout();
        variableSize();
        variableSizeFooterCheckout();
    });

    document.getElementById('user_profile_button').addEventListener('keydown', function() {
        if(event.key == 'Enter') {
            openMenu();
        };
    });
}