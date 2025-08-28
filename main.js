// fetch("https://dog.ceo/api/breeds/image/random")
//   .then((response) => response.json())
//   .then((data) => console.log(data))
//   .catch((error) => console.error("erro ao buscar os dados", error));

//   async/await

async function CarregarUsuarios() {
  try {
    let response = await fetch("https://dog.ceo/api/breeds/image/random");
    let data = await response.json();

    let imgDog = document.getElementById("my-dog");
    imgDog.src = data.message;
  } catch (error) {
    console.error("erro ao buscar os dados:", error);
  }
}

let botao = document.getElementById("btn-dog");
botao.addEventListener("click", CarregarUsuarios);
