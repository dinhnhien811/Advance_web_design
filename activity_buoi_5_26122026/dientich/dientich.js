// const dientich = (a,b) => {
//     let dt = a*b;
//     return dt;
// }

// kq = dientich(5,6);
// console.log(kq);

const dientich = () => {
    const a = document.getElementById("length").value;
    const b = document.getElementById("width").value;
    const dt = a * b;
    document.getElementById("result").value = dt;
    console.log(dt);
}

//dientich();