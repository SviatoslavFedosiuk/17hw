const URL = "https://pixabay.com/api/";

const API_KEY = "55978789-34cee20f3e80b0b0a22936120";

let currentPage = 1;

const limit = 9;

let search = "Editor's Choice";

const listRef = document.querySelector(".list");
const loadbtn = document.querySelector(".btn")

function getImagesApi(){
    return fetch(`${URL}?key=${API_KEY}&q=${search}&page=${currentPage}&per_page=${limit}&orientation=horizontal`)
.then(res => res.json())
};
function render() {
    getImagesApi().then((res)=>{
        console.log(res.totalHits);
        console.log(currentPage * limit);
        if (currentPage * limit >= res.totalHits) {
    loadbtn.disabled = true;
    loadbtn.classList.add("disabled-btn")
}
        createImagesMarkup(res.hits)
    });
}

function createImagesMarkup(array){
    const images = array.map(({largeImageURL, tags})=>{
        return `<li class="item">
    <img src="${largeImageURL}" alt="${tags}" class="images">
</li>`
    }).join("");
    listRef.insertAdjacentHTML("beforeend", images)
}

loadbtn.addEventListener("click", ()=>{
    currentPage += 1;
    localStorage.setItem("pages", JSON.stringify(currentPage));
    render()
});
let lastPage = JSON.parse(localStorage.getItem("pages"))
    currentPage = lastPage

render()