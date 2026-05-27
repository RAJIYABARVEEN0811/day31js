function greet(callback){

    console.log("Hello");
    
    callback();
    
    }
    
    function message(){
    
    console.log("Callback Function");
    
    }
    
    greet(message);
    
    const myPromise =new Promise((resolve,reject)=>{
    
    let success=true;
    
    if(success){
    
    resolve("Promise Resolved");
    
    }
    
    else{
    
    reject("Promise Rejected");
    
    }
    
    }
    
    );
    myPromise
    
    .then(
    
    (result)=>{
    
    console.log(result);
    
    }
    
    )
    
    .catch(
    
    (error)=>{
    
    console.log(error);
    
    }
    
    );