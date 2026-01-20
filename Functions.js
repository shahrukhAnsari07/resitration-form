function greet(name,callback){
    console.log(`Hello, ${name}`);
    callback();
}

function goodbye(){
    console.log("Goodbye!");
}

greet("Shahrukh",goodbye);