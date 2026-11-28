document.addEventListener('DOMContentLoaded', () => {
    
    const getCatBtn = document.querySelector('#get-cat-btn');
    const catContainer = document.querySelector('#cat-container');

    async function getCat(){
        console.log('Fetching cat image...');
        const response = await fetch('https://api.thecatapi.com/v1/images/search');
        const data = await response.json();
        console.log(data);
    }

    getCatBtn.addEventListener('click', getCat);
});