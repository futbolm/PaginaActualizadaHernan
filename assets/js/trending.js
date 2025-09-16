const trendings=document.querySelectorAll('.Trending'); 
const NexTrending=document.getElementById('ArrowRighT');
const PrevTrending=document.getElementById('ArrowLefT');  

let trendingActual=0; 
let trendingVisibles=6; 

function ActualizarTrendingVisibles(){
    if(window.innerWidth<=500){
        trendingVisibles=1
    }
    else if(window.innerWidth<768){
        trendingVisibles=2;
    }else{
        trendingVisibles=6; 
    }

    mostrarTrending();
}


function mostrarTrending(){
    trendings.forEach((trending,index)=>{
        if(index>=trendingActual && index<trendingActual + trendingVisibles){
            trending.style.display='block'; 
        }else{
            trending.style.display='none'; 
        }
    })
}

function avanzarTrending(){
    if(trendingActual<trendings.length - trendingVisibles){
        trendingActual++; 
        mostrarTrending(); 
    }
}

function retrocederTrending(){
    if(trendingActual>0){
        trendingActual--; 
        mostrarTrending(); 
    }
}

NexTrending.addEventListener('click',avanzarTrending); 
PrevTrending.addEventListener('click',retrocederTrending); 

window.addEventListener('resize',ActualizarTrendingVisibles); 
ActualizarTrendingVisibles(); 