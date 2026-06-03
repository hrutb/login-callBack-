const loginForm = document.getElementById('loginForm');
const emailControl = document.getElementById('email');
const passwordControl = document.getElementById('password');


function onLogin({email,password}){ 
     setTimeout(() => {
        let success = email==='hrutwik@gmail.com' && password==='hru123' ;

        if(success){ 
 
             let res= 'Login is successfull' ;
             swal.fire({ 
                title:res ,
                icon:'success',
                timer:2400
             })
              redirectToDash();

        }else{ 
              let err= 'Login is failed...!' ;
             swal.fire({ 
                title:err ,
                icon:'error',
                timer:2400
             })
        }

     },400);        

}



function redirectToDash(){ 
        console.log("Dashboard is opened...!");
        
}




function onSubmit(eve){ 
            eve.preventDefault(); 

         let loginObj= { 
             email:emailControl.value,
             password:passwordControl.value,
               
            }   

          onLogin(loginObj);  
}



loginForm.addEventListener('submit', onSubmit)