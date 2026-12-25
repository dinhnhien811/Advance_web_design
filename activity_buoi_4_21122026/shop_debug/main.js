var man = [
    {
        id:1,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "250.000",
        image:"https://static.format.vn/media/catalog/product/cache/cc5c3aec958af2ab5435e1e9a2a07942/1/0/10005894_ghi-s_ng_2450_10005927-_xanh-t_m-than_2450_1_1_1.jpg"
    },
    {
        id:2,
        name: "Quần baggy đen sang trọng QQ ",
        code: "TC1025011BA",
        price: "398.000" ,
        image:"https://static.format.vn/media/catalog/product/cache/6f72ed25a9fa6bcc89cad3c4d073add6/1/0/10005894_be-_m-_2450_10005906__en_2750_1.jpg"
    },
    {
        id:3,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "300.000" ,
        image:"https://toplist.vn/images/800px/4men-shop-175469.jpg"
    },
    {
        id:4,
        name: "The Cosmo (Đen) Quần short khaki",
        code: "TC1025011BA",
        price: "300.000" ,
        image:"https://static.format.vn/media/catalog/product/cache/cc5c3aec958af2ab5435e1e9a2a07942/1/0/10005892_be_1950_10005907__en_2950_1_1_1.jpg"
    },
]

var woment = [
    {
        id:1,
        name: "Váy Fashion",
        code: "TC1025011BA",
        price: "250.000" ,
        image:"https://cdn.kkfashion.vn/34840-large_default/ao-so-mi-nu-mau-trang-tay-dai-asm22-40.jpg"
    },
    {
        id:2,
        name: "Áo thun phối váy ngắn ",
        code: "TC1025011BA",
        price: "398.000" ,
        image:"https://blog2024.theciu.vn/wp-content/uploads/2024/06/va%CC%81y-1-1.jpg"
    },
    {
        id:3,
        name: "Áo khoác",
        code: "TC1025011BA",
        price: "300.000" ,
        image:"https://cdn.hstatic.net/products/1000392326/fmv094.x-3898k-_fqn9399.b-1098k_ebf70e1f7089412a84ad0499cf6fb5f4_master.jpg"
    },
    {
        id:4,
        name: "Áo thun",
        code: "TC1025011BA",
        price: "300.000" ,
        image:"https://js0fpsb45jobj.vcdn.cloud/storage/upload/media/gumac3/apg11044/3-be-apg11044.jpg"
    },
]

function listProducts() {
    for (let i=0; i<= man.length-1; i++) {
        var demo= '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem; ">';
        demo += '<img src="'+man[i].image+'" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">'+man[i].name+'</h5>';
        demo += '<p class="card-text">'+man[i].price+'</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>'
        demo +='</div>';
        demo +='</div>';
        demo +='</div>';
        console.log(demo);
        document.getElementById("men").innerHTML += demo;
    }
    for (let i=0; i<= woment.length-1; i++) {
        var demo= '<div class="col-3">';
        demo += '<div class="card" style="width: 18rem; ">';
        demo += '<img src="'+woment[i].image+'" class="card-img-top" style="height:400px;">';
        demo += '<div class="card-body">';
        demo += '<h5 class="card-title">'+woment[i].name+'</h5>';
        demo += '<p class="card-text">'+woment[i].price+'</p>';
        demo += '<a href="#" class="btn btn-primary" onclick="oder()">Đặt mua</a>'
        demo +='</div>';
        demo +='</div>';
        demo +='</div>';
        console.log(demo);
        document.getElementById("woment").innerHTML += demo;
    }
}

function oder(){
    alert("thank you your order ");
}