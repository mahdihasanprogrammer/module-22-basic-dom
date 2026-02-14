  const student= {
        name:'hasan',
        id:120,
        study: function (subject){
           return('studying subject'+' '+ subject )
        }
     }

    console.log(student.study('welcome'));


    // querySelectorAll;
    const span = document.querySelectorAll('.cloth p span');
     for(const i of span){
        console.log(i.innerText)
     }

     const query = document.querySelector('.cloth')


     

