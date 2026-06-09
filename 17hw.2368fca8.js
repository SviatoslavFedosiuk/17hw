let e=1,t=document.querySelector(".list"),a=document.querySelector(".btn");function s(){fetch(`https://pixabay.com/api/?key=55978789-34cee20f3e80b0b0a22936120&q=Editor's Choice&page=${e}&per_page=9&orientation=horizontal`).then(e=>e.json()).then(s=>{let o;console.log(s.totalHits),console.log(9*e),9*e>=s.totalHits&&(a.disabled=!0,a.classList.add("disabled-btn")),o=s.hits.map(({largeImageURL:e,tags:t})=>`<li class="item">
    <img src="${e}" alt="${t}" class="images">
</li>`).join(""),t.insertAdjacentHTML("beforeend",o)})}a.addEventListener("click",()=>{e+=1,localStorage.setItem("pages",JSON.stringify(e)),s()}),e=JSON.parse(localStorage.getItem("pages")),s();
//# sourceMappingURL=17hw.2368fca8.js.map
