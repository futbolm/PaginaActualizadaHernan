const shops = document.querySelectorAll('.Shop'); 
const NextShop = document.getElementById('ArrowRighS'); 
const PrevShop = document.getElementById('ArrowLefS'); 

let ShopActual=0; 
let ShopVisibles=6; 

function ActualizarShopVisibles(){
    if(window.innerWidth<768){
        ShopVisibles=1; 
    }else{
        ShopVisibles=6
    }

    mostrarShop(); 
}

function mostrarShop(){
    shops.forEach((shop,index)=>{
        if(index>=ShopActual && index<ShopActual + ShopVisibles){
            shop.style.display='block'; 
        }else{
            shop.style.display='none'; 
        }
    })
}


function avanzarShop(){
    if(ShopActual<shops.length - ShopVisibles){
        ShopActual++; 
        mostrarShop(); 
    }
}

function retrocederShop(){
    if(ShopActual>0){
        ShopActual--; 
        mostrarShop(); 
    }
}


NextShop.addEventListener('click',avanzarShop); 
PrevShop.addEventListener('click',retrocederShop); 

window.addEventListener('resize',ActualizarShopVisibles);
ActualizarShopVisibles(); 
