document.getElementById("buscar").addEventListener("click", function(){
    const nome = document.getElementById("pokemonName").value.toLowerCase();
    // É uma função do js que faz uma requisição HTTP (como se fosse acessar um site)
    fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`)
        .then(resposta =>{
            if(!resposta.ok){
                throw new Error("poKémon não encontrado!");
            
            }
            return resposta.json();
        })
        .then(dados =>{
            document.getElementById("resultado").innerHTML = `
            <h2>${dados.name.toUpperCase()}</h2>
            <img src="${dados.sprites.front_default}" alt="${dados.name}">
            <p>Peso: ${dados.weight/10} kg </p>
            <p>Altura: ${dados.height/10} m</p>
            `
        })
        .catch(erro =>{
            document.getElementById("resultado").innerHTML
            `<p style="color:red;">${erro.messago}</p>`
        })
})