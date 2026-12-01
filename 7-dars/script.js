 let tasklar=[
            {id: 1, nomi:"Uxlash", bajarilganmi: true},
            {id: 2, nomi : "Dars qilish", bajarilganmi: false},
            {id: 3, nomi:"Ovqatlanish", bajarilganmi: true}
        ]

       function tasklarniKorsat(royxat) {
            const container = document.getElementById("note-cards");
            container.innerHTML = "";
            let html=""
            let index=0;
            for (let task of royxat) {
                container.innerHTML += `
                    <div class="note-card">
                        <input onchange="taskniOzgartir(${index})" type="checkbox" ${task.bajarilganmi ? "checked" : ""}>
                        <label class="main-text ${task.bajarilganmi ? "task-done": ""}">${task.nomi}</label>
                        <img src="./svg/Frame 6.svg" alt="">
                        <button class="delete-btn" onclick="taskniOchir(${index})"><img src="./svg/trash-svgrepo-com 1.svg" alt=""></button>
                    </div>
            `
            index++;
        }
        if (royxat.length === 0) {
        container.innerHTML = `
            <div>
                <img src="./svg/Ellipse 3.png" alt="Empty...">
                <h3>Empty.....</h3>
            </div>
        `;
}
}
tasklarniKorsat(tasklar);

function addTask(){
    const yangiNomi = document.querySelector(".add__task__input").value.trim();
    if (yangiNomi === "") {
    alert("Iltimos, TODO listingizni yozing!!");
    return;
}
    const yangiId = tasklar.length > 0 ? tasklar[tasklar.length - 1].id + 1 : 1;
    const yangiTask = {
    id: yangiId,
    nomi: yangiNomi,
    bajarilganmi: false
};

    tasklar.push(yangiTask);
    tasklarniKorsat(tasklar);
}


const dialog=document.getElementById("add__task__model");
document.getElementById("fixed-btn").addEventListener("click", function(){
    dialog.showModal();
    document.querySelector(".add__task__input").value=""
    
})
document.querySelector(".cancel__button").addEventListener("click" ,function(){
    dialog.close();
})
document.querySelector(".apply__button").addEventListener("click", function(){
    addTask();
    dialog.close();
})
function taskniOzgartir(index){
    tasklar[index].bajarilganmi=!tasklar[index].bajarilganmi;
    tasklarniKorsat(tasklar);
}
function taskniOchir(index){
    tasklar.splice(index, 1);
    tasklarniKorsat(tasklar);
}
function filterQil(tasklar){
    let bajarilganlar=[]
    let bajarilmaganlar=[]

    for(let task of tasklar){
        if(task.bajarilganmi){
            bajarilganlar.push(task);
        }else{
            bajarilmaganlar.push(task);
        }
    }

    let select =document.getElementById("note-type");

    if(select.value=="all"){
        tasklarniKorsat(tasklar);
    }else if(select.value=="complete"){
        tasklarniKorsat(bajarilganlar)
    }else{
        tasklarniKorsat(bajarilmaganlar)
    }
}

document.getElementById("note-type").addEventListener("change", function(){
  filterQil(tasklar);
})

function taskniQidir(matn){
    let qidiralyotganTasklar=[];
    for(let task of tasklar){
        if(task.nomi.toLowerCase().startsWith(matn.toLowerCase())){
            qidiralyotganTasklar.push(task);
        }
        
    }
    tasklarniKorsat(qidiralyotganTasklar);
}

document.querySelector(".input-note").addEventListener("input", function(){
    taskniQidir(document.querySelector(".input-note").value)
})


        document.getElementById("night-btn").addEventListener("click", function () {
            document.querySelector("body").classList.toggle("body-bg");
            let matnlar = document.querySelectorAll(".main-text");
            for (let matn of matnlar) matn.classList.toggle("main-text-night");
            if (document.querySelector("body").classList.contains("body-bg")) {
                document.getElementById("night-btn").innerHTML = '<img src="./assest/img/icons/light.svg" alt="">';
            } else {
                document.getElementById("night-btn").innerHTML = '<img src="./assest/img/icons/night.svg" alt="">';
            }
        });