let btns =document.querySelectorAll(".opner");
let buns =document.querySelectorAll(".opped");
let close =document.querySelectorAll(".close");
let closer =document.querySelectorAll(".closer")

btns.forEach((btn,index)=>{
    btn.onclick = function(){
       if (buns[index].style.display ==="block"){
        buns[index].style.display="none";
       }
       else{
        buns[index].style.display="block";
       }
    };
});

close.forEach((cos,index)=>{
    cos.onclick = function(){
       if (buns[index].style.display ==="block"){
        buns[index].style.display="none";
       }
       else{
        buns[index].style.display="block";
       }
    };
});
closer.forEach((coser,index)=>{
    coser.onclick = function(){
       if (buns[index].style.display ==="block"){
        buns[index].style.display="none";
       }
       else{
        buns[index].style.display="block";
       }
    };
});

