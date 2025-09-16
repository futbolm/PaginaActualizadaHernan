const Departs=document.querySelectorAll('.Depart'); 
const nextDepart=document.getElementById('ArrowRighD'); 
const prevtDepart=document.getElementById('ArrowLefD'); 

let departActual=0; 
let departVisible=4; 


function ActualizarDepartVisibles(){
    if(window.innerWidth<768){
        departVisible=1; 
    }else{
        departVisible=4; 
    }

    mostrarDepart(); 
}


function mostrarDepart(){
    Departs.forEach((depart,index)=>{
        if(index>=departActual && index<departActual + departVisible){
            depart.style.display='block'; 
        }else{
            depart.style.display='none'; 
        }
    })
}

function avanzarDepart(){
    if(departActual<Departs.length - departVisible){
        departActual++; 
        mostrarDepart(); 
    }
}

function retrocederDepart(){
    if(departActual>0){
        departActual--; 
        mostrarDepart(); 
    }
}


nextDepart.addEventListener('click',avanzarDepart); 
prevtDepart.addEventListener('click',retrocederDepart); 

window.addEventListener('resize',ActualizarDepartVisibles); 
ActualizarDepartVisibles(); 