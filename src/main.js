const xhr = new XMLHttpRequest ();
const requestURL = 'https://api.github.com/users/immi09'
xhr.open('GET', requestURL)
xhr.onreadystatechange = function(){
    console.log(xhr.readyState)
    if (xhr.readyState === 4){
        const data = JSON.parse(this.responseText)
        console.log(typeof data);
        // console.log(data.followers)
        console.log(data.login)
    const avatar = document.querySelector('#avatar').innerHTML='<img src="https://avatars.githubusercontent.com/u/75577360?v=4" class="p-2 rounded-2xl" alt=""></img>';  
const nameIm = document.querySelector('#fullName').textContent = data.name;
        
const adrs = document.getElementById('address').textContent = data.location;

    }
}
xhr.send();
  


