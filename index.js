//weather app

const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
const apikey = "520a5085eb1f4e9bff53c88bc7d5473b";
weatherForm.addEventListener("submit", event => {
    event.preventDefault();

    const city = cityInput.value;

    if (city) {
    try{
        const getWeatherData = await getWeatherData (city);
        displayWeatherInfo(getWeatherData);
    }
     catch(error){

     }
    else {
        displayError("Please enter a City")
    }
    });
async function getWeatherData(city) {

}
function displayWeatherInfo(data) {

}
function getWeatherEmoji(weatherId) {

}
function displayError(message) {
    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = message;
    errorDisplay.classList.add("errorDisplay");
    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}
