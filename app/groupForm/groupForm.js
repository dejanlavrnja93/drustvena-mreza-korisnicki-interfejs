function initializeForm() {
    const form = document.querySelector('#group-form');

    form.addEventListener('submit', function(event) {
        event.preventDefault();
        submit();
    });

    let cancelButton = document.querySelector('#cancelButton');

    cancelButton.addEventListener('click', function() {
        window.location.href = '../groups/groups.html';
    });

    getGroups();
}

function getGroups() {
    const urlParams = new URLSearchParams(window.location.search);
    const groupId = urlParams.get('id');

    if (!groupId) {
        return; // No group ID provided, exit the function
    }
    fetch('http://localhost:5018/api/grupe' + groupId)
        .then(response => {
            if (!response.ok) {
                const error = new Error('Greška pri učitavanju: ' + response.status);
                error.response = response;
                throw error;
            }
            return response.json();
        })
        .then(group => {
            document.querySelector('#nazivGrupe').value = group.naziv;
            document.querySelector('#datumOsnivanja').value = group.datumOsnivanja;
        })
        .catch(error => {
            console.error('Error', error.message);
            if (error.response && error.response.status === 404) {
                alert('Grupa sa ID ' + groupId + ' nije pronađena.');
            }else {
                alert('Došlo je do greške pri učitavanju grupe. Molimo pokušajte ponovo.');
            }
        });
    
}
function submit() {
    const form = document.querySelector('#group-form');
    const formData = new FormData(form);

    const groupData = {
        imeGrupe: formData.get('nazivGrupe'),
        datumOsnivanja: formData.get('datumOsnivanja')
    };

    const nameError = document.querySelector('#nameError');
    nameError.textContent = '';

    const dateError = document.querySelector('#dateError');
    dateError.textContent = '';

    if (groupData.imeGrupe.trim() === '') {
        nameError.textContent = 'Naziv grupe je obavezan.';
        return;
    }

    if (groupData.datumOsnivanja.trim() === '') {
        dateError.textContent = 'Datum osnivanja je obavezan.';
        return;
    }

    

    let method = 'POST';
    let url = 'http://localhost:5018/api/grupe';

    const urlParams = new URLSearchParams(window.location.search);
    const groupId = urlParams.get('id');

    if (groupId) {
        method = 'PUT';
        url += '/' + groupId;
    }

    fetch(url, {
        method: method,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(groupData)
    })
    .then(response => {
        if (!response.ok) {
            const error = new Error('Greška pri slanju: ' + response.status);
            error.response = response;
            throw error;
        }

        
    })
    .then(data => {
        window.location.href = '../groups/groups.html';
    })
    .catch(error => {
        console.error('Error', error.message);

        if (error.response && error.response.status === 404) {
            alert('Grupa sa ID ' + groupId + ' nije pronađena.');
        } else if (error.response && error.response.status === 400) {
            alert('Zahtev nije validan. Molimo proverite unete podatke.');
        } else {
            alert('Došlo je do greške pri slanju podataka. Molimo pokušajte ponovo.');
        }
    });
}

document.addEventListener('DOMContentLoaded',initializeForm);