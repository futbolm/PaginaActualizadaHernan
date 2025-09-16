const categorias=document.querySelectorAll('.Categorias');
const CatNext=document.getElementById('ArrowRight'); 
const Catprev=document.getElementById('ArrowLeft'); 

let categoriActual=0; 
let categoriaVisible=8; 

function ActualizarCategoriasVisibles(){
     if(window.innerWidth<=400){
        categoriaVisible=1;
    }else
    if(window.innerWidth<768){
        categoriaVisible=4; 
    }
    else{
        categoriaVisible=8;
    }

    mostrarCategorias(); 
}

function mostrarCategorias(){
    categorias.forEach((categoria,index)=>{
        if(index>=categoriActual && index<categoriActual + categoriaVisible){
            categoria.style.display='block'; 
        }else{
            categoria.style.display='none'; 
        }
    })
}

function avanzarCategoria(){
    if(categoriActual<categorias.length - categoriaVisible){
        categoriActual++; 
        mostrarCategorias(); 
    }
}

function retrocederCategoria(){
    if(categoriActual>0){
        categoriActual--; 
        mostrarCategorias(); 
    }
}

CatNext.addEventListener('click',avanzarCategoria); 
Catprev.addEventListener('click',retrocederCategoria); 

window.addEventListener('resize',ActualizarCategoriasVisibles); 
ActualizarCategoriasVisibles(); 
