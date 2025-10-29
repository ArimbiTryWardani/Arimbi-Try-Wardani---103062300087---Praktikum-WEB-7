// script.js
document.querySelector('button[type="submit"]').addEventListener('click', function(event){
    event.preventDefault(); // cegah form submit
    alert("Thank you for contacting me!");
});

