let a =5;
    function ham1() {
        a1 = 7;
        console.log(a1);
        console.log(a);
    }

    function ham2() {
        let a2 = 9;
        {
            let a21 = 11;
            console.log(a21);
            console.log(a2);
            console.log(a);
        }
    }
    function main() {
        a3 = 5;
        console.log(a3);
    }
//ham1();
ham2();
//console.log(a);
console.log(a1);