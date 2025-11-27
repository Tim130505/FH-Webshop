"use strict"


window.onload = function() {
    onloading();
    variableSize();
    window.addEventListener('resize', function() {
        variableSize();
    });
}