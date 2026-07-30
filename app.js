let url = "http://universities.hipolabs.com/search?name=";

let btn = document.querySelector("button");

btn.addEventListener("click", async () => {
    let country = document.querySelector("input").value;

    let collArr = await getCollege(country);
    show(collArr);
});

function show(colArr) {
    let list = document.querySelector("#list");
    list.innerHTML = "";
    for (let col of colArr) {
        let li = document.createElement("li");
        let a = document.createElement("a");
        li.innerText = col.name + " - ";
        a.innerText = col.web_pages[0];
        a.href = col.web_pages[0];
        a.target = "_blank";
        li.appendChild(a);
        list.appendChild(li);
    }
}

async function getCollege(country) {
    try {
        let res = await axios.get(url + country);
        return res.data;
    } catch (e) {
        console.log(e);
        return [];
    }
}