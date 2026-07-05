
let header = document.querySelector('.navbar');

fetch('header.html').then(response=>response.text()).then(data=>{
    header.innerHTML = data;
});
