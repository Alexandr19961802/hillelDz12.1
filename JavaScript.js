let saved=""
document.querySelector(".btn1").addEventListener("click",()=>{
    let save=prompt("Введите ссылку")
    if(save){
        saved=save
        alert("Ссылка сохранена")
    }
}
)

document.querySelector(".btn2").addEventListener("click",()=>{
    if(saved){
        window.location.href=saved
    }
    else{

        alert("Сначала введите ссылку на первый профиль")
    }
})