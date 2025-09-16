// dealing as array


const original_ans = ["Messi","Brazil","CristianoRonaldo","RealMadrid","KylianMbappe"];
const form = document.querySelector('form');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data = new FormData(form);
    const ans = Array.from(data.values());

    let result = 0;
    for(let i=0;i<ans.length;i++){
        if(ans[i]===original_ans[i]){
            result++;
        }
    }
    const res = document.getElementById('result');
    res.innerText = `${result} out of 5 are correct` ;
})




