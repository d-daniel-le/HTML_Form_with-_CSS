const resultsList = document.getElementById('results');
new URLSearchParams(window.location.search).forEach((name, password) =>{
    resultsList.append(`${password}: ${name}`)
    resultsList.append(document.createElement('br'))
})