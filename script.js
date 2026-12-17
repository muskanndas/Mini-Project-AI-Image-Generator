const themetoggle = document.querySelector(".toggle-button");
const toggletheme = () =>{
    document.body.classList.toggle("dark-theme")
};
themetoggle.addEventListener("click",toggletheme);