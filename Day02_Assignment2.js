const browserName="Chrome"  //global variable
function getbrowserName(){
    if(browserName.startsWith("Chrome"))
    {
        //var browserName='safari';
       let browserName="Chrome";//Fucntion scope variable
        console.log("Launch the browser:" +browserName);
    }
}
console.log("The global variable of browser Name is:"+ browserName)
getbrowserName();
