const quote = document.querySelector('#quote');
const author = document.querySelector('#author');
const btn = document.querySelector("#btn");

btn.addEventListener( 'click', () =>{
    getQuote()
});


function getQuote() {
    fetch('https://thequoteshub.com/api/')
    .then( (response) =>{
        return response.json();  
    })
    .then( (data)=>{
        console.log(data);
        quote.innerText = data.text;
        author.innerText = data.author;
    })
    .catch( (error) =>{
        console.log(`ERROR: ${error}`);
    })
}