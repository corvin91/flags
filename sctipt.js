let country = async () => {
    try {
        let req = await fetch('https://raw.githubusercontent.com/mledoze/countries/master/countries.json')
        let res = await req.json()
        renderCard(res)
        serchcardpam(res)
        sorting(res)
        filterRegion(res)


    } catch (e) {
        console.error(e + 'xatolik');

    } finally {
        console.log('malumot keldi');

    }
}
let darkBtn = document.querySelector(".dark-btn");

darkBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        darkBtn.textContent = "Light Mode";
    } else {
        darkBtn.textContent = "Dark Mode";
    }
});

country()
function renderCard(flags) {
    let wrapper = document.querySelector('.grid')
    wrapper.innerHTML = ''
    flags.forEach((e, i, arr) => {
        let card = document.createElement('div')
        card.classList = 'card'
        card.innerHTML = `
          <img src="https://flagsapi.com/${e.cca2}/flat/64.png" alt="" />
          <p>${e.name.common}</p>
        <button class="open-map"> Open Map </button>
        `
        let btn = card.querySelector('.open-map')
        btn.addEventListener('click', () => {
            window.open(`https://www.google.com/maps?q=${e.latlng[0]},${e.latlng[1]}`)
        })
        wrapper.append(card)
        console.log(e);
    })
}
function serchcardpam(flags) {
    let input = document.querySelector('.input')
    input.addEventListener('input', () => {
        let inputValue = input.value.toLowerCase()
        let result = flags.filter((e) => e.name.common.trim().toLowerCase().includes(inputValue))
        renderCard(result)
    })
}


function sorting(country) {
    let select = document.querySelector('select')
    select.addEventListener('change', () => {
        let selectValue = select.value
        if (selectValue === "Z-a") {
            let natija = country.sort((a, b) => a.name.common.localeCompare(b.name.common))
            renderCard(natija)
        } else if (selectValue === 'A-z') {
            let natija = country.sort((a, b) => b.name.common.localeCompare(a.name.common))
            renderCard(natija)
        }

    })

}


function filterRegion(flags) {
    let regionSelect = document.querySelector('.region-select');

    regionSelect.addEventListener('change', () => {
        let selectedRegion = regionSelect.value;

        if (selectedRegion === "all") {
            renderCard(flags); // Hammasini qaytarish
        } else {
            let result = flags.filter(c => c.region === selectedRegion);
            renderCard(result);
        }
    });
}
filterRegion(res);
function filterRegion(flags) {
    let regionSelect = document.querySelector('.region-select');

    regionSelect.addEventListener('change', () => {
        let selectedRegion = regionSelect.value;

        if (selectedRegion === "all") {
            renderCard(flags);
            return;
        }

        let filtered = flags.filter(item => item.region === selectedRegion);
        renderCard(filtered);
    });
}


