function jogar(){

    if(document.getElementById("pedra").checked == false &&
       document.getElementById("papel").checked == false 
       && document.getElementById("tesoura").checked == false){

        alert("selecione um função")

    }
    else{
        let sorteio = meth.floor(Math.random()*3);

        switch(sorteio){
            case 0 :
                document.getElementById("pc").src="pcpedra.png";
                break;
                case 1:
                    document.getElementById("pc").src="pcpapel.png";
                case 2:
                    document.getElementById(pc).src="pctesoura.png";
                break;        
        }
    }
    






}