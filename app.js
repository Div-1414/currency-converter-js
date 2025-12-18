const from=document.querySelector("#select-from");
const to=document.querySelector("#select-to");
const btn=document.querySelector("#buttn");
const fromImg = document.querySelector("#from-img");
const toImg = document.querySelector("#to-img");


function addoptions(select,defaultselect){
    for(code in currencyData){
        let newoption=document.createElement("option");
        newoption.value=code;
        newoption.innerText=currencyData[newoption.value].countryName;
        select.appendChild(newoption);
    }
    select.value=defaultselect;
};
addoptions(from,"USD");
addoptions(to,"INR");
function updateflag(select,img){
    const currentcurrency=select.value;
    const theflg=currencyData[currentcurrency].countryCode;
    img.src=`https://flagsapi.com/${theflg}/flat/64.png`;
    
};
from.addEventListener("change",()=>{
    updateflag(from,fromImg);
});
to.addEventListener("change",()=>{
    updateflag(to,toImg);
});
async function calculate() {
    try{
    const fromvalue =from.value;
    const tovalue=to.value;
    const amount=document.querySelector("#entered-amount");
    const amountVal = Number(amount.value);

    let showval=document.querySelector(".converted");
        if(showval.classList.contains("hidden")){
        showval.classList.remove("hidden");
    }

    let url =`https://open.er-api.com/v6/latest/${fromvalue}`;
    let response=await fetch(url);
    if (!response.ok) {

       throw new Error("API error");
    }

    let data= await response.json();
    const torate=  data.rates[tovalue];
    const finalval = (amountVal * torate).toFixed(2);
    showval.innerText=` ${amountVal} ${currencyData[fromvalue].countryName} currency units are equal to ${finalval}                                           ${currencyData[tovalue].countryName} currency units`;
    }catch(err){
     let showval=document.querySelector(".converted");
     showval.classList.remove("hidden");
     showval.innerText="Internet Or API Error!";

    }
    
};
btn.addEventListener("click",()=>{
    const amount=document.querySelector("#entered-amount");
    if(amount.value==""){
        alert("Please enter valid Amount.");
    }
    else if(amount.value<0){
        alert("Amount can not be less then 0");
    }
    else{
        calculate();
    }
    
});