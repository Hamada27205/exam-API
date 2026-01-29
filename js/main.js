const navItems = document.querySelectorAll(".nav-item");

navItems.forEach(item => {
  item.addEventListener("click", () => {
    
    navItems.forEach(i => i.classList.remove("active"));


    item.classList.add("active");
  });
});

let gc  = document.getElementById("global-country");
let glc = document.getElementById("global-city");
let clr = document.getElementById("clear-selection-btn");

// عناصر العرض
const selectedCountryName = document.getElementById("selected-country-name");
const selectedCityName = document.getElementById("selected-city-name");
const selectedCountryFlag = document.getElementById("selected-country-flag");
let searchBtn = document.getElementById("global-search-btn");


// ================= الدول =================
async function populateCountries() {
    let res = await fetch("https://date.nager.at/api/v3/AvailableCountries");
    let countries = await res.json();
    console.log("🚀 ~ populateCountries ~ countries:", countries)

    gc.innerHTML = `<option value="">Select Country</option>`;
    glc.innerHTML = `<option value="">Select City</option>`;

    countries.forEach(country => {
        let option = document.createElement("option");
        option.value = country.name; // اسم الدولة
        option.textContent = `${country.name} (${country.countryCode})`;
        option.dataset.code = country.countryCode; // خزنا countryCode هنا
        gc.appendChild(option);
    });
}

populateCountries();

const allowedCities = {
"Andorra": ["Andorra la Vella", "Encamp", "Sant Julià de Lòria", "La Massana"],
"Albania": ["Tirana", "Durres", "Vlore", "Shkoder"],
"Armenia": ["Yerevan", "Gyumri", "Vanadzor", "Dilijan"],
"Argentina": ["Buenos Aires", "Córdoba", "Rosario", "Mendoza"],
"Austria": ["Vienna", "Graz", "Linz", "Salzburg"],
"Australia": ["Canberra", "Sydney", "Melbourne", "Brisbane"],
"Åland Islands": ["Mariehamn"],
"Bosnia and Herzegovina": ["Sarajevo", "Banja Luka", "Mostar", "Tuzla"],
"Barbados": ["Bridgetown", "Speightstown", "Oistins", "Holetown"],
"Belgium": ["Brussels", "Antwerp", "Ghent", "Charleroi"],
"Benin": ["Porto-Novo", "Cotonou", "Parakou", "Djougou"],
"Bolivia": ["Sucre", "La Paz", "Santa Cruz", "Cochabamba"],
"Brazil": ["Brasília", "São Paulo", "Rio de Janeiro", "Salvador"],
"Bahamas": ["Nassau", "Freeport", "Marsh Harbour", "West End"],
"Botswana": ["Gaborone", "Francistown", "Maun", "Serowe"],
"Belarus": ["Minsk", "Gomel", "Mogilev", "Vitebsk"],
"Bulgaria": ["Sofia", "Plovdiv", "Varna", "Burgas"],
"Belize": ["Belmopan", "Belize City", "San Ignacio", "Orange Walk"],
"Canada": ["Ottawa", "Toronto", "Vancouver", "Montreal"],
"DR Congo": ["Kinshasa", "Lubumbashi", "Mbuji-Mayi", "Kananga"],
"Congo": ["Brazzaville", "Pointe-Noire", "Dolisie", "Nkayi"],
"Switzerland": ["Bern", "Zurich", "Geneva", "Basel"],
"Chile": ["Santiago", "Valparaíso", "Concepción", "Antofagasta"],
"China": ["Beijing", "Shanghai", "Guangzhou", "Shenzhen"],
"Colombia": ["Bogotá", "Medellín", "Cali", "Barranquilla"],
"Costa Rica": ["San José", "Alajuela", "Cartago", "Heredia"],
"Cuba": ["Havana", "Santiago de Cuba", "Camagüey", "Holguín"],
"Cyprus": ["Nicosia", "Limassol", "Larnaca", "Paphos"],
"Czechia": ["Prague", "Brno", "Ostrava", "Plzen"],
"Germany": ["Berlin", "Munich", "Hamburg", "Frankfurt"],
"Denmark": ["Copenhagen", "Aarhus", "Odense", "Aalborg"],
"Dominican Republic": ["Santo Domingo", "Santiago de los Caballeros", "La Romana", "San Pedro de Macorís"],
"Ecuador": ["Quito", "Guayaquil", "Cuenca", "Santo Domingo"],
"Estonia": ["Tallinn", "Tartu", "Narva", "Pärnu"],
"Egypt": ["Cairo", "Alexandria", "Giza", "Luxor"],
"Spain": ["Madrid", "Barcelona", "Valencia", "Seville"],
"Finland": ["Helsinki", "Espoo", "Tampere", "Vantaa"],
"Faroe Islands": ["Tórshavn", "Klaksvík", "Tvøroyri"],
"France": ["Paris", "Marseille", "Lyon", "Toulouse"],
"Gabon": ["Libreville", "Port-Gentil", "Franceville", "Oyem"],
"United Kingdom": ["London", "Birmingham", "Manchester", "Glasgow"],
"Grenada": ["St. George's", "Gouyave", "Grenville", "Hillsborough"],
"Georgia": ["Tbilisi", "Batumi", "Kutaisi", "Rustavi"],
"Guernsey": ["St. Peter Port"],
"Ghana": ["Accra", "Kumasi", "Tamale", "Takoradi"],
"Gibraltar": ["Gibraltar"],
"Greenland": ["Nuuk", "Sisimiut", "Ilulissat", "Qaqortoq"],
"Gambia": ["Banjul", "Serekunda", "Brikama", "Bakau"],
"Greece": ["Athens", "Thessaloniki", "Patras", "Heraklion"],
"Guatemala": ["Guatemala City", "Mixco", "Villa Nueva", "Quetzaltenango"],
"Guyana": ["Georgetown", "Linden", "New Amsterdam", "Bartica"],
"Hong Kong": ["Hong Kong"],
"Honduras": ["Tegucigalpa", "San Pedro Sula", "Choloma", "La Ceiba"],
"Croatia": ["Zagreb", "Split", "Rijeka", "Osijek"],
"Haiti": ["Port-au-Prince", "Cap-Haïtien", "Les Cayes", "Gonaïves"],
"Hungary": ["Budapest", "Debrecen", "Szeged", "Miskolc"],
"Indonesia": ["Jakarta", "Surabaya", "Bandung", "Medan"],
"Ireland": ["Dublin", "Cork", "Limerick", "Galway"],
"Isle of Man": ["Douglas"],
"Iceland": ["Reykjavik", "Akureyri", "Hafnarfjordur", "Kópavogur"],
"Italy": ["Rome", "Milan", "Naples", "Turin"],
"Jersey": ["Saint Helier"],
"Jamaica": ["Kingston", "Montego Bay", "Spanish Town", "Portmore"],
"Japan": ["Tokyo", "Osaka", "Kyoto", "Yokohama"],
"Kenya": ["Nairobi", "Mombasa", "Kisumu", "Eldoret"],
"South Korea": ["Seoul", "Busan", "Incheon", "Daegu"],
"Kazakhstan": ["Astana", "Almaty", "Shymkent", "Karaganda"],
"Liechtenstein": ["Vaduz", "Schaan", "Balzers", "Triesen"],
"Lesotho": ["Maseru", "Teyateyaneng", "Mafeteng", "Berea"],
"Latvia": ["Riga", "Daugavpils", "Liepaja", "Jelgava"],
"Lithuania": ["Vilnius", "Kaunas", "Klaipėda", "Šiauliai"],
"Luxembourg": ["Luxembourg City", "Esch-sur-Alzette", "Differdange", "Dudelange"],
"Madagascar": ["Antananarivo", "Toamasina", "Fianarantsoa", "Mahajanga"],
"Malta": ["Valletta", "Birkirkara", "Sliema", "Mosta"],
"Mexico": ["Mexico City", "Guadalajara", "Monterrey", "Puebla"],
"Monaco": ["Monaco", "Monte Carlo", "La Condamine", "Fontvieille"],
"Montenegro": ["Podgorica", "Nikšić", "Herceg Novi", "Cetinje"],
"Moldova": ["Chișinău", "Tiraspol", "Bălți", "Bender"],
"Mongolia": ["Ulaanbaatar", "Erdenet", "Darkhan", "Choibalsan"],
"Montserrat": ["Plymouth", "Brades", "Salem", "Little Bay"],
"Morocco": ["Rabat", "Casablanca", "Fez", "Marrakesh"],
"Mozambique": ["Maputo", "Matola", "Beira", "Nampula"],
"Namibia": ["Windhoek", "Swakopmund", "Walvis Bay", "Rundu"],
"Nicaragua": ["Managua", "León", "Granada", "Masaya"],
"Niger": ["Niamey", "Zinder", "Maradi", "Tahoua"],
"Nigeria": ["Abuja", "Lagos", "Kano", "Port Harcourt"],
"Netherlands": ["Amsterdam", "Rotterdam", "The Hague", "Utrecht"],
"North Macedonia": ["Skopje", "Bitola", "Kumanovo", "Tetovo"],
"Norway": ["Oslo", "Bergen", "Trondheim", "Stavanger"],
"New Zealand": ["Wellington", "Auckland", "Christchurch", "Hamilton"],
"Panama": ["Panama City", "Colón", "David", "Santiago"],
"Papua New Guinea": ["Port Moresby", "Lae", "Mount Hagen", "Madang"],
"Paraguay": ["Asunción", "Ciudad del Este", "Encarnación", "San Lorenzo"],
"Peru": ["Lima", "Arequipa", "Trujillo", "Chiclayo"],
"Philippines": ["Manila", "Quezon City", "Cebu City", "Davao City"],
"Poland": ["Warsaw", "Krakow", "Lodz", "Wroclaw"],
"Portugal": ["Lisbon", "Porto", "Braga", "Coimbra"],
"Puerto Rico": ["San Juan", "Bayamón", "Ponce", "Carolina"],
"Romania": ["Bucharest", "Cluj-Napoca", "Timisoara", "Iasi"],
"Russia": ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg"],
"San Marino": ["San Marino", "Serravalle", "Borgo Maggiore", "Domagnano"],
"Serbia": ["Belgrade", "Novi Sad", "Niš", "Kragujevac"],
"Singapore": ["Singapore", "Jurong East", "Woodlands", "Tampines"],
"Slovakia": ["Bratislava", "Košice", "Prešov", "Žilina"],
"Slovenia": ["Ljubljana", "Maribor", "Celje", "Kranj"],
"Svalbard and Jan Mayen": ["Longyearbyen"],
"Suriname": ["Paramaribo", "Lelydorp", "Nieuw Nickerie", "Moengo"],
"El Salvador": ["San Salvador", "Santa Ana", "San Miguel", "Soyapango"],
"Sweden": ["Stockholm", "Gothenburg", "Malmo", "Uppsala"],
"Switzerland": ["Bern", "Zurich", "Geneva", "Basel"],
"Türkiye": ["Ankara", "Istanbul", "Izmir", "Bursa"],
"Tunisia": ["Tunis", "Sfax", "Sousse", "Gabès"],
"Ukraine": ["Kyiv", "Kharkiv", "Odesa", "Dnipro"],
"United States": ["Washington, D.C.", "New York", "Los Angeles", "Chicago"],
"Uruguay": ["Montevideo", "Salto", "Paysandú", "Maldonado"],
"Vatican City": ["Vatican City"],
"Venezuela": ["Caracas", "Maracaibo", "Valencia", "Barquisimeto"],
"Vietnam": ["Hanoi", "Ho Chi Minh City", "Da Nang", "Can Tho"],
"South Africa": ["Pretoria", "Johannesburg", "Cape Town", "Durban"],
"Zimbabwe": ["Harare", "Bulawayo", "Gweru", "Mutare"],
};


gc.addEventListener("change", async () => {
    let countryName = gc.value;

    // نمسح المدن القديمة
    glc.innerHTML = `<option value="">Select City</option>`;

    if (!countryName || !allowedCities[countryName]) return;

    // نضيف المدن المسموح بها
    allowedCities[countryName].forEach((city, index) => {
        let option = document.createElement("option");
        option.value = city;
        option.textContent = city;
        if (index === 0) option.selected = true; // أول مدينة مختارة
        glc.appendChild(option);
    });

    // نعرض أول مدينة مختارة
    selectedCityName.textContent = `• ${allowedCities[countryName][0]}`;

    // نجيب countryCode من select option
    let selectedOption = gc.selectedOptions[0];
    let countryCode = selectedOption.dataset.code;

    // جلب بيانات الدولة من REST Countries API
    try {
        let res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
        if (res.ok) {
            let data = await res.json();
            let code = data[0].cca2.toLowerCase(); // رمز الدولة Alpha-2
            selectedCountryFlag.src = `https://flagcdn.com/w80/${code}.png`;
        }
    } catch (error) {
        console.error("خطأ في جلب العلم:", error);
    }

    // نعرض اسم الدولة
    selectedCountryName.textContent = countryName;
});
glc.addEventListener("change", () => {
    let city = glc.value;

    if (!city) {
        selectedCityName.textContent = "";
        return;
    }

    // عرض المدينة المختارة تحت
    selectedCityName.textContent = `• ${city}`;
});


searchBtn.addEventListener("click", async () => {

    let selectedOption = gc.selectedOptions[0];
    if (!selectedOption) return;

    let countryCode = selectedOption.dataset.code;

    try {
        let res = await fetch(`https://restcountries.com/v3.1/alpha/${countryCode}`);
        let data = await res.json();

        let c = data[0];

        // ====== تحديث البيانات ======

        // العلم
        document.querySelector(".dashboard-country-flag").src = c.flags.png;

        // الاسم
        document.querySelector(".dashboard-country-title h3").textContent = c.name.common;

        // الاسم الرسمي
        document.querySelector(".official-name").textContent = c.name.official;

        // المنطقة
        document.querySelector(".region").innerHTML =
            `<i class="fa-solid fa-location-dot"></i> ${c.region} • ${c.subregion || ""}`;

        // العاصمة
        document.querySelector(".dashboard-country-detail .value").textContent = c.capital?.[0] || "-";

        // السكان
        document.querySelectorAll(".dashboard-country-detail .value")[1]
            .textContent = c.population.toLocaleString();

        // المساحة
        document.querySelectorAll(".dashboard-country-detail .value")[2]
            .textContent = c.area.toLocaleString() + " km²";

        // القارة
        document.querySelectorAll(".dashboard-country-detail .value")[3]
            .textContent = c.region;

        // كود الاتصال
        document.querySelectorAll(".dashboard-country-detail .value")[4]
            .textContent = "+" + (c.idd.root + (c.idd.suffixes?.[0] || "")).replace("+", "");

        // جهة القيادة
        document.querySelectorAll(".dashboard-country-detail .value")[5]
            .textContent = c.car.side;

        // بداية الأسبوع
        document.querySelectorAll(".dashboard-country-detail .value")[6]
            .textContent = c.startOfWeek;

        // ===== العملات =====
        let currencyDiv = document.querySelectorAll(".extra-tags")[0];
        currencyDiv.innerHTML = "";

        Object.values(c.currencies || {}).forEach(cur => {
            currencyDiv.innerHTML += `<span class="extra-tag">${cur.name} (${cur.symbol})</span>`;
        });

        // ===== اللغات =====
        let langDiv = document.querySelectorAll(".extra-tags")[1];
        langDiv.innerHTML = "";

        Object.values(c.languages || {}).forEach(l => {
            langDiv.innerHTML += `<span class="extra-tag">${l}</span>`;
        });

        // ===== الحدود =====
        let borderDiv = document.querySelectorAll(".extra-tags")[2];
        borderDiv.innerHTML = "";

        (c.borders || []).forEach(b => {
            borderDiv.innerHTML += `<span class="extra-tag border-tag">${b}</span>`;
        });

        // ===== جوجل مابس =====
        document.querySelector(".btn-map-link").href = c.maps.googleMaps;
        // ===== الوقت المحلي =====
let tz = c.timezones[0]; // مثال UTC+02:00

// استخراج الأوفست
let offset = tz.replace("UTC", "");
let sign = offset[0] === "-" ? -1 : 1;

let [hours, minutes] = offset.substring(1).split(":").map(Number);
let totalOffset = sign * (hours * 60 + minutes);

// امسح أي ساعة قديمة
if (window.clockInterval) {
    clearInterval(window.clockInterval);
}

window.clockInterval = setInterval(() => {
    let now = new Date();

    // وقت UTC
    let utc = now.getTime() + now.getTimezoneOffset() * 60000;

    // وقت الدولة
    let countryTime = new Date(utc + totalOffset * 60000);

    document.getElementById("country-local-time")
        .textContent = countryTime.toLocaleTimeString();
}, 1000);

localStorage.setItem("selectedCountry", JSON.stringify({
            name: c.name.common,
            officialName: c.name.official,
            flag: c.flags.png,
            region: c.region,
            subregion: c.subregion,
            capital: c.capital?.[0] || "-",
            population: c.population,
            area: c.area,
            continent: c.region,
            callingCode: "+" + (c.idd.root + (c.idd.suffixes?.[0] || "")).replace("+", ""),
            carSide: c.car.side,
            startOfWeek: c.startOfWeek,
            currencies: c.currencies,
            languages: c.languages,
            borders: c.borders,
            googleMaps: c.maps.googleMaps,
            timezone: c.timezones[0],
        }));

        // حفظ المدينة المختارة
        localStorage.setItem("selectedCity", glc.value);

    } catch (err) {
        console.log("Error:", err);
    }

});

clr.addEventListener("click", () => {
    // مسح localStorage
    localStorage.removeItem("selectedCountry");
    localStorage.removeItem("selectedCity");

    // مسح العرض
    selectedCountryName.textContent = "";
    selectedCityName.textContent = "";
    selectedCountryFlag.src = "";

    // مسح الـ dashboard
    document.querySelector(".dashboard-country-flag").src = "";
    document.querySelector(".dashboard-country-title h3").textContent = "";
    document.querySelector(".official-name").textContent = "";
    document.querySelector(".region").innerHTML = "";
    document.querySelectorAll(".dashboard-country-detail .value").forEach(v => v.textContent = "-");
    document.querySelectorAll(".extra-tags").forEach(div => div.innerHTML = "");
    document.querySelector(".btn-map-link").href = "#";

    // مسح الـ select
    gc.value = "";
    glc.innerHTML = `<option value="">Select City</option>`;

    // مسح الوقت المحلي
    document.getElementById("country-local-time").textContent = "";

    // ايقاف الـ live clock لو شغال
    if (window.clockInterval) {
        clearInterval(window.clockInterval);
        window.clockInterval = null;
    }
});
window.addEventListener("DOMContentLoaded", () => {
    let savedCountry = JSON.parse(localStorage.getItem("selectedCountry"));
    let savedCity = localStorage.getItem("selectedCity");

    if (savedCountry) {
        selectedCountryName.textContent = savedCountry.name;
        selectedCountryFlag.src = savedCountry.flag;
        gc.value = savedCountry.name;

        if (allowedCities[savedCountry.name]) {
            glc.innerHTML = `<option value="">Select City</option>`;
            allowedCities[savedCountry.name].forEach(city => {
                let option = document.createElement("option");
                option.value = city;
                option.textContent = city;
                if (city === savedCity) option.selected = true;
                glc.appendChild(option);
            });
        }
    }

    if (savedCity) {
        selectedCityName.textContent = `• ${savedCity}`;
    }
});
let sidebar = document.getElementById("sidebar");
let overlay = document.getElementById("sidebar-overlay");
let mobileMenuBtn = document.getElementById("mobile-menu-btn");

// لما تدوس على زرار الموبايل
mobileMenuBtn.addEventListener("click", (e) => {
  sidebar.classList.add("open");
  overlay.classList.remove("hidden");
});

// لما تدوس في أي مكان في الصفحة
document.addEventListener("click", (e) => {
  // لو الـ sidebar مفتوح
  if (sidebar.classList.contains("open")) {

    // لو الدوسة مش جوه الـ sidebar ومش على زرار المينيو
    if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
      sidebar.classList.remove("open");
      overlay.classList.add("hidden");
    }
  }
});


