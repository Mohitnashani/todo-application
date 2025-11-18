
const input= document.getElementById("entertask")
const list=document.getElementById("list")
const btn=document.getElementById("addtasks")
btn.addEventListener("click",(e)=>{
    e.preventDefault();
    const value= input.value.trim();
    
    if(value==="") return;
    
    const li = document.createElement("li")
    li.textContent =value;
    list.appendChild(li);

    input.value="";
}
);