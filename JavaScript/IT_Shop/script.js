const itemList = document.querySelector('#item-list');
const itemCount = document.querySelector('#count_item'); 
const STORAGE_KEY = 'item-shops';

itemList.addEventListener('click',function(e){
    e.preventDefault();
    const target = e.target;
    console.log(target);

    if (target.classList.contains('add-to-cart')){
        const id = target.dataset.id;
        const  name = target.dataset.name;
        const price = target.dataset.price;

        console.log(id);

        const item = {
            id: id,
            name: name,
            price: price,
            qty: 1
        }

        const itemData = localStorage.getItem(STORAGE_KEY);
        let itemArray;
        if(itemData == null) {
            itemArray = [];
        }else {
            itemArray = JSON.parse(itemData)
        }
        
        let status = false;

        itemArray.forEach(function(itemValue, index){
            console.log(itemValue);
            console.log(itemValue.name);
            
            if (itemValue.id == id) {
                itemValue.qty++;
                status = true;
            }
            
        })

        if(status == false) {
            itemArray.push(item);
        }

        const itemString = JSON.stringify(itemArray);
        localStorage.setItem(STORAGE_KEY, itemString);
        cartCount();
    }
    
})

cartCount();
function cartCount() {
    const itemData = localStorage.getItem(STORAGE_KEY);
    if(itemData) {
        let itemArray = JSON.parse(itemData);
        
        let count = 0;
        itemArray.forEach(function(itemValue, index) {
            if (itemArray != 0) {
                count += Number(itemValue.qty);
                itemCount.textContent = count;
            }else {
                itemCount.textContent = 0;
            }
        })
    }
}