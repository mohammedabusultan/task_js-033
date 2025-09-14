function reges() {
    var name = document.getElementById("name").value ; 
    var email = document.getElementById("email").value ; 
    var password = document.getElementById("password").value ; 
    var confirm_pass = document.getElementById("confirm_pass").value ;
    var result = document.getElementById("result") ; 

    result.setAttribute("class" ,"alert alert-danger" ) ;


    if (name =="" || email =="" || password =="" || confirm_pass ==""){
        result.innerHTML = "يجب ادخال القيم" ; 
        return false ;

    }else if (name.length  < 5 || name.length  > 15 ){
        result.innerHTML = " يجب أن لا يزيد عدد الحروف عن 15 أو لا يقل عن 5" ;
        return false ; 
    
    }else if(email.indexOf("@" , 3) == -1){
        result.innerHTML = "يجب ادخال علامة @" ; 
        return false ; 
        

    }else if(email.indexOf(".com") == -1){
        result.innerHTML = "يجب ادخال .com" ; 
        return false ; 

    
    
    }else if (password.length <8){
        result.innerHTML = "يجب ان يكون عدد القيم أكثر أو يساوي 8 " ; 
        return false ; 
        

    }else if (confirm_pass != password){
        result.innerHTML = "يجب ان يكون القيمتين متساويتين " ; 
        return false ; 

}else{
return true;

}
}