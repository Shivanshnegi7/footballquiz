// dealing as object

const original_ans = {
    q1:"Messi",
    q2:"Brazil",
    q3:"CristianoRonaldo",
    q4:"RealMadrid",
    q5:"KylianMbappe"
}

const form = document.querySelector('form');
form.addEventListener('submit',(e)=>{
e.preventDefault();
const data = new FormData(form);
let result = 0;
for(let [key,value] of data.entries()){
if(value===original_ans[key]){
    result++;
}
}
const res = document.getElementById('result');
res.innerText = `${result} out of 5 are correct`;
})




