const categorybtn = document.getElementById("categorybtn");
const allSection = document.getElementById("card-section");
const spinner=document.getElementById("loading-spinner");

const modalTittle=document.getElementById("modal-tittle");
const modalImage=document.getElementById("modal-image");
const modalCategory=document.getElementById("modal-category");
const modalPrice=document.getElementById("modal-price");
const modalDescripttion=document.getElementById("modal-description");

const cardContainer=document.getElementById("addto-card-section");
const emptyCard=document.getElementById("emptycard");

let addtoCard=[];
let totalAmount=document.getElementById("total");

const catagory = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then((res) => res.json())
        .then((data) => {
            categoryShow(data.categories)
        })
}
catagory()

const categoryShow = (data) => {
    data.forEach(element => {
        const button = document.createElement("button");
        button.className = "btn w-full mb-2";
        button.innerText = element.category_name;
        button.onclick =()=>selectCategory(element.id,button);
        categorybtn.appendChild(button)
    });
}

async function selectCategory(id,button) {
    showLoading()
    const allbtn=document.querySelectorAll("#categorybtn button,#alltreebtn");
    allbtn.forEach(btn=>{
        btn.classList.remove("active");
    })
    button.classList.add("active");
    const res=await fetch(`https://openapi.programming-hero.com/api/category/${id}`)
    const data=await (res).json()
    cardSection(data.plants)
    hideLoading()
}

document.getElementById("alltreebtn").addEventListener("click",function(){
    showLoading()
    const allbtn=document.querySelectorAll("#categorybtn button");
    allbtn.forEach(btn=>{
        btn.classList.remove("active");
    })
    this.classList.add("active");
    allTree()
})

const showLoading=()=>{
    spinner.classList.remove("hidden");
    spinner.classList.add("flex");
}

const hideLoading=()=>{
    spinner.classList.add("hidden");
    spinner.classList.remove("flex")
}

const allTree = () => {
    showLoading()
    fetch("https://openapi.programming-hero.com/api/plants")
        .then((res) => res.json())
        .then((data) => {
            hideLoading()
            cardSection(data.plants);
        })
}
allTree()

const cardSection = (card) => {
    allSection.innerHTML = "";
    card.forEach(element => {
        const card = document.createElement("div");
        card.innerHTML = `
        <div class="card bg-white p-4 rounded-md max-w-sm">
            <div class="rounded-sm w-full h-[186px]">
            <img onclick="showModal(${element.id})" src="${element.image}" alt="Loading this image" class="w-full h-full">
            </div>
            <h1 class="text-[#1F2937] font-semibold mt-3 mb-2">${element.name}</h1>
            <p>${element.description.length > 80 ? element.description.slice(0,80)+ "..." : element.description}</p>
            <div class="flex justify-between mt-2">
                <button class="btn btn-soft btn-primary">${element.category}</button>
                <p>৳${element.price}</p>
            </div>
            <button onclick="CardSHow(${element.id}, '${element.name}', ${element.price})" class="btn bg-[#15803D] mt-4 text-white">Add to Cart</button>
        </div>
        `
        allSection.appendChild(card);
    })
}

function CardSHow(id,name,price){
    const existing=addtoCard.find(item=>item.id == id)
    if(existing){
        existing.quentity+=1;
    }else{
        addtoCard.push({
        id,
        name,
        price,
        quentity:1
    })
    }
    upDatecard()
}

function upDatecard(){
    if(addtoCard.length == 0){
        emptyCard.classList.remove("hidden");
        cardContainer.innerHTML="";
        totalAmount.innerText=0;
        return;
    }
    emptyCard.classList.add("hidden")
    let total=0;
    emptyCard.classList.add("hidden")
    cardContainer.innerHTML=""
    addtoCard.forEach((card)=>{
        total+=card.price * card.quentity;
        const div=document.createElement("div");
        div.innerHTML=`
        <div class="bg-[#F0FDF4] p-2">
            <div class="flex justify-between items-center">
                <div>
                    <h2 class="text-[#1F2937] font-semibold mb-2">${card.name}</h2>
                    <div>
                        <span>৳${card.price}</span> x <span>${card.quentity}</span>
                    </div>
                    <p>Total: <span>${card.price * card.quentity}</span>
                </div>
                <div onclick="removecard(${card.id})"><i class="fa-solid fa-x"></i></div>
            </div>
        </div>
        `
        cardContainer.appendChild(div);
    })
    totalAmount.innerText=total;
}

function removecard(id){
    const updateCardElement=addtoCard.filter(item => item.id !==id);
    addtoCard=updateCardElement;
    upDatecard()
}

function showModal(id){
    fetch(`https://openapi.programming-hero.com/api/plant/${id}`)
    .then((res)=>res.json())
    .then((data)=>{
        modalTittle.innerText=data.plants.name;
        modalImage.setAttribute("src",data.plants.image);
        modalCategory.innerText=data.plants.category;
        modalPrice.innerText=data.plants.price;
        modalDescripttion.innerText=data.plants.description;
        my_modal.showModal()
    })
}