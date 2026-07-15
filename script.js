
function predictPrice(){
    let area=
    parseFloat(document.getElementByld("area").value);
    let bedrooms=
    parseint(document.getElementByld("bedrooms").value);
    if(isNaN(area)||isNaN(bedrooms)){
        document.getElementByld("result").innerHT
        ML=
        "Please enter valid values.";
        return;
}
//Simple prediction formula(demo only)
let price=(area*5000)+(bedrooms*300000);
document.getElementByld("result").innerHT
ML=
"Estimated Price:"+
price.toLocaleString("en-IN");
}