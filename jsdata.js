
const input=document.querySelector("input")
const addbutton=document.querySelector("button")
const sectioncontainer=document.querySelector(".container")
input.value

addbutton.addEventListener("click",addUserData)

function addUserData(){
console.log(input.value)
fetch("http://localhost:3001/data",{
    method:"POST",
    headers:{
        "Content-Type":"application/json"
    },
    body:JSON.stringify({
        id:Date.now(),
        name:input.value,
    })
})
.then((res)=>res.json())
.then((data)=>{
console.log(data)
fetchData()
})
input.value=""
}

function fetchData() {

    fetch("http://localhost:3001/getdata")
    .then(res => res.json())
    .then(data => {
        let section = "";
        data.forEach(element => {
            section += `<section>${element.name}</section>`;
        });
        sectioncontainer.innerHTML = section;
    });

}

