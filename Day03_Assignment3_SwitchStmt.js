function runTests(){
let testType='Smoke';
switch(testType){
    case 'Smoke':
        console.log("Smoke");
        break;
    case 'Sanity':
        console.log("Sanity");
        break;
    case 'Regression' :
        console.log("Regression");
        break;
default:
  console.log("Smoke");
  break;
}
}
runTests();