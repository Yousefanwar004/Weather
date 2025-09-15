let searchInput = document.querySelector('#searchInput');
let find = document.querySelector('#find');

function getDayName(dateStr) {
    let date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "long" });
}

async function getWeather(location) {
    try {
        let response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=6f813409ab0d455f8e8174738251209&q=${location}&days=3`);
        let data = await response.json();

        let cards = document.querySelectorAll(".weather-table .col-lg-4");
        console.log(data.forecast.forecastday);
        console.log(cards);
        
        

        data.forecast.forecastday.forEach((day, index) => {
            let card = cards[index];
            console.log(card);
            
            let dayName = getDayName(day.date);
            let dateNum = new Date(day.date).getDate();
            let monthName = new Date(day.date).toLocaleDateString("en-US", { month: "long" });

            let spans = card.querySelectorAll("span");
            console,console.log(spans);
            
             
            spans[0].innerText = dayName;
            if (spans[1]) spans[1].innerText = `${dateNum} ${monthName}`;

            card.querySelector(".degree").innerHTML = day.day.maxtemp_c + "<sup>o</sup>C";
            if (card.querySelector("small")) {
                card.querySelector("small").innerHTML = day.day.mintemp_c + "<sup>o</sup>";
            }
            card.querySelector("img").src = "https:" + day.day.condition.icon;
            card.querySelector(".custom").innerText = day.day.condition.text;
            
        });

        document.querySelector("#current .location").innerText = data.location.name;

    } catch (error) {
        console.log(error);
    }
}

getWeather("Cairo");

searchInput.addEventListener('input', function () {
    let city = searchInput.value;
    if (city.trim() !== "") {
        getWeather(city);
    } else {
    }
});


