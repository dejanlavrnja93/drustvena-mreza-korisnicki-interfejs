function initialize() {
    let addBtn = document.querySelector('#addBtn');
    addBtn.addEventListener('click', function() {
        window.location.href = '../groupForm/groupForm.html';
    });
    getAllGroups();
}

function getAllGroups() {
    fetch('http://localhost:5018/api/grupe')
    .then(response => {
        if (!response.ok) {
            throw new Error('Greška pri učitavanju: ' + response.status);
        }
        return response.json();
    })
    .then(rezultat => renderData(rezultat.data))
    .catch(error => {console.error('Error:', error.message); 
        let table =document.querySelector('table');
        if(table){
            table.style.display = 'none';
        }
        alert('Došlo je do greške prilikom učitavanja podataka.');
    });
}

function renderData(groups) {
    let table= document.querySelector('table tbody');
    table.innerHTML = '';

    let tableHeader = document.querySelector('table thead');
    if(groups.length === 0){
        tableHeader.classList.add('hidden');
    

    let noDataMessage = document.querySelector('#no-data-message');
    noDataMessage.classList.remove('hidden');
    }
    else{
        let noDataMessage = document.querySelector('#no-data-message');
        noDataMessage.classList.add('hidden');
        tableHeader.classList.remove('hidden');
    

        groups.forEach(group => {
           let row = document.createElement('tr');

            let naziv= document.createElement('td');
            naziv.textContent= group.imeGrupe;
            row.appendChild(naziv);
            naziv.style.cursor = 'pointer';

            naziv.addEventListener('click', function() {
             window.location.href ='../groupUsers/groupUsers.html?id=' + group.id;
});

            let datum= document.createElement('td');
            datum.textContent= group.datumOsnivanja.split('T')[0];
            row.appendChild(datum);

            let obrisiBtn= document.createElement('td');
            let deleteBtn = document.createElement('button');
            deleteBtn.textContent= 'Obrisi';
        
            deleteBtn.addEventListener('click', function() {
               fetch('http://localhost:5018/api/grupe/' + group.id, {method: 'DELETE'})
               .then(response => {
                    if (!response.ok) {
                        const error =new Error('Greška prilikom brisanja grupe: ' + response.status);
                        error.response = response;
                        throw error;    
                    }
                getAllGroups();
                })
               .catch(error => {
                    console.error('Error:', error.message);
                    if(error.response && error.response.status === 404) {
                       alert('Grupa nije pronađena.');
                    }else{
                        alert('Došlo je do greške prilikom brisanja grupe. Molimo pokušajte ponovo. ');
                    }
                });
            });
        obrisiBtn.appendChild(deleteBtn);
        row.appendChild(obrisiBtn);
        table.appendChild(row);
    });
}
}

  document.addEventListener('DOMContentLoaded', initialize);