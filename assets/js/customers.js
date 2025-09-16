const Customers =document.querySelectorAll('.Customers');
const nextCust=document.getElementById('ArrowRighC'); 
const PrevCust=document.getElementById('ArrowLefC'); 

let customerActual=0; 
let customerVisible=4; 

function ActualizarCustomerVisibles(){
    if(window.innerWidth<768){
        customerVisible=1; 
    }else{
        customerVisible=4; 
    }

    mostrarCustomer(); 
}


function mostrarCustomer(){
    Customers.forEach((customer,index)=>{
        if(index>=customerActual && index<customerActual+customerVisible){
            customer.style.display='block'; 
        }else{
            customer.style.display='none'; 
        }
    })
}

function avanzarCustomer(){
    if(customerActual<Customers.length - customerVisible){
        customerActual++; 
        mostrarCustomer(); 
    }
}

function retrocederCustomer(){
    if(customerActual>0){
        customerActual-- ;
        mostrarCustomer(); 
    }
}


nextCust.addEventListener('click',avanzarCustomer); 
PrevCust.addEventListener('click',retrocederCustomer); 

window.addEventListener('resize',ActualizarCustomerVisibles);
ActualizarCustomerVisibles(); 