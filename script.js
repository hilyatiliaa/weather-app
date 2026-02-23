async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "0dcbb787d0af063b8958eca219ceaa38";

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if (response.ok) {

        const weatherMain = data.weather[0].main;

        // GANTI BACKGROUND SESUAI CUACA
        if (weatherMain === "Rain") {
            document.body.style.backgroundImage = "url('rain.gif')";
        } 
        else if (weatherMain === "Clear") {
            document.body.style.backgroundImage = "url('sunny.gif')";
        } 
        else if (weatherMain === "Clouds") {
            document.body.style.backgroundImage = "url('cloudy.gif')";
        }

        document.getElementById("result").innerHTML = `
            <h3>${data.name}</h3>
            <p>Suhu: ${data.main.temp}°C</p>
            <p>Kondisi: ${data.weather[0].description}</p>
            <p>Kelembapan: ${data.main.humidity}%</p>
            <p>Angin: ${data.wind.speed} m/s</p>
        `;
    } else {
        document.getElementById("result").innerHTML =
            "Kota tidak ditemukan 😢";
    }
}