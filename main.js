var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productCount = document.getElementById("productCount");
var productDesc = document.getElementById("productDesc");
var productImage = document.getElementById("productImage");
var btnSearch = document.getElementById("btnSearch");
var hidden = document.getElementById("removeAll");
var Add = document.getElementById("btnAdd");
var Edit = document.getElementById("btnEdit");

//===== Create >
var proList;
var gindex;

if (localStorage.X != null) {
  proList = JSON.parse(localStorage.X);
} else {
  proList = [];
}
function create() {
  var product = {
    img: `img/${productImage.files[0].name}`,
    Name: productName.value,
    Price: productPrice.value,
    Category: productCategory.value,
    Count: productCount.value,
    Category: productCategory.value,
    Desc: productDesc.value,
  };
  //countProduct
  if (product.Count > 1) {
    for (var i = 0; i < product.Count; i++) {
      proList.push(product);
    }
  } else {
    proList.push(product);
  }

  localStorage.setItem("X", JSON.stringify(proList));
  clear();
  display();
  count();
}

//=== Clear >
function clear() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDesc.value = "";
  productCount.value = "";
}

//=== Display >
function display() {
  var Box = "";
  for (var i = 0; i < proList.length; i++) {
    Box += `
  <div class="col-md-2 p-2 text-black rounded divBackground">
    <img src="${proList[i].img}" alt="Iphone" class="w-100 rounded h-50" />
    <h2 class="h4 text-center text-uppercase">${proList[i].Name}</h2>
    <p>Price : ${proList[i].Price} EGP</p>
    <p>Category : ${proList[i].Category}</p>
    <p>Desc : ${proList[i].Desc}</p>
    <div>
    <button class="btn btn-dark w-100 mb-2 " onclick="deletedIndex(${i})" > Delete <i class="fas fa-trash"> </i></button>
    <button class="btn btn-warning w-100 "  id="updated" onclick="edit(${i})"> Edit <i class="fa-solid fa-pen"></i> </button>
    </div>
  </div>
  `;
  }
  document.getElementById("myProduct").innerHTML = Box;
  var removeAllProduct = document.getElementById("removeAll");
  if (proList.length > 1) {
    removeAllProduct.innerHTML = `
    <button  onclick="DeletedAll()" id="removeAll" class="container w-100 p-2 m-2 rounded-3">
          Remove All Items
    </button>
    `;
  } else {
    if (proList.length == 1) {
      removeAllProduct.innerHTML = "";
    }
  }
}
display();

function DeletedAll() {
  proList.splice(0);
  localStorage.clear();
  display();
}

//======== Delete product >

function deletedIndex(x) {
  proList.splice(x, 1);
  console.log(proList);
  localStorage.setItem("X", JSON.stringify(proList));
  display();
}

//==>( Search )

function search() {
  var word = btnSearch.value;
  var Box = "";
  for (var i = 0; i < proList.length; i++) {
    if (proList[i].Name.toLowerCase().includes(word.toLowerCase())) {
      Box += `
  <div class="col-md-2 p-2 text-black rounded divBackground">
    <img src="img/16 m.jpg" alt="Iphone" class="w-100 rounded" />
    <h2 class="h4 text-center text-uppercase">${proList[i].Name}</h2>
    <p>Price : ${proList[i].Price} EGP</p>
    <p>Category : ${proList[i].Category}</p>
    <p>Desc : ${proList[i].Desc}</p>
    <div>
    <button class="btn btn-dark w-100 mb-2 " onclick="deletedIndex(${i})" > Delete <i class="fas fa-trash"> </i></button>
    <button class="btn btn-warning w-100 "  > Update <i class="fa-solid fa-pen"></i> </button>
    </div>
  </div>
  `;
    }
    if (Box == "") {
      document.getElementById("myProduct").innerHTML =
        `<h2 class="m-5 p-2 bg-black text-white text-center rounded-2">Not Founded</h2>`;
    } else {
      document.getElementById("myProduct").innerHTML = Box;
    }
  }
}

//===>( Update )
function edit(index) {
  gindex = index;
  productName.value = proList[index].Name;
  productPrice.value = proList[index].Price;
  productCategory.value = proList[index].Category;
  productCount.value = proList[index].Count;
  productDesc.value = proList[index].Desc;
  Add.classList.add("d-none");
  Edit.classList.remove("d-none");
}

function Update() {
  proList[gindex].Name = productName.value;
  proList[gindex].Price = productPrice.value;
  proList[gindex].Category = productCategory.value;
  proList[gindex].Count = productCount.value;
  proList[gindex].Desc = productDesc.value;
  Add.classList.remove("d-none");
  Edit.classList.add("d-none");
  localStorage.setItem("X", JSON.stringify(proList));
  display(proList);
}
