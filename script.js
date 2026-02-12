const xhr = new XMLHttpRequest();
xhr.open('GET', 'https://jsonplaceholder.typicode.com/todos/10', true);
xhr.onload = function() {
    if (xhr.status === 200) {
        const data = JSON.parse(xhr.responseText);
        console.log('Data received:', data);
    } else {
        console.error('Error fetching data:', xhr.status);
    }
};
xhr.onerror = function() {
    console.error('Network error');
};
xhr.send();