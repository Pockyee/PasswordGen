const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
const numbers =["0", "1", "2", "3", "4", "5", "6", "7", "8", "9",]
const symbols =["~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"]


const btn = document.getElementById("btn-gen")
const s = document.getElementById('slider');
const v = document.getElementById('val');
const sb = document.getElementById('sb')
const nb = document.getElementById('nb')
const pw1 = document.getElementById("pw1");
const pw2 = document.getElementById("pw2");

v.textContent = s.value;
s.addEventListener('input', () => (v.textContent = s.value));




function keygen(len, pwset){
    let key = ""
    for (let i=0; i<len; i+=1){
        key += pwset[Math.floor(Math.random()*pwset.length)]
    }
    return key
}


function showkey(){
    let pwset=characters
        if (sb.checked) {
            pwset = pwset.concat(symbols)
        }
        if (nb.checked){
            pwset = pwset.concat(numbers)
        }

    const len = Number(s.value)
    document.getElementById("pw1").textContent=keygen(len,pwset)
    document.getElementById("pw2").textContent=keygen(len,pwset)
}

btn.addEventListener("click", showkey)
pw1.addEventListener("click", async () => {
    const text = pw1.textContent.trim();
    await navigator.clipboard.writeText(text);
    const original = pw1.textContent;
    pw1.textContent = "Copied ✓";
    setTimeout(() => {
    pw1.textContent = original;
    }, 1000);
});
pw2.addEventListener("click", async () => {
    const text = pw2.textContent.trim();
    await navigator.clipboard.writeText(text);
    const original = pw2.textContent;
    pw2.textContent = "Copied ✓";
    setTimeout(() => {
    pw2.textContent = original;
    }, 1000);
});