const itemList = document.querySelector("#item-list");
const itemCount = document.querySelector("#count_item");
const STORAGE_KEY = "item-shops";
console.log(itemList);

if (itemList) {
  itemList.addEventListener("click", function (e) {
    e.preventDefault();
    const target = e.target;
    console.log(target);

    if (target.classList.contains("add-to-cart")) {
      const id = target.dataset.id;
      const name = target.dataset.name;
      const price = target.dataset.price;

      console.log(id);

      const item = {
        id: id,
        name: name,
        price: price,
        qty: 1,
      };

      const itemData = localStorage.getItem(STORAGE_KEY);
      let itemArray;
      if (itemData == null) {
        itemArray = [];
      } else {
        itemArray = JSON.parse(itemData);
      }

      let status = false;

      itemArray.forEach(function (itemValue, index) {
        console.log(itemValue);
        console.log(itemValue.name);

        if (itemValue.id == id) {
          itemValue.qty++;
          status = true;
        }
      });

      if (status == false) {
        itemArray.push(item);
      }

      const itemString = JSON.stringify(itemArray);
      localStorage.setItem(STORAGE_KEY, itemString);
      cartCount();
    }
  });
}

cartCount();
function cartCount() {
  const itemData = localStorage.getItem(STORAGE_KEY);
  if (itemData) {
    let itemArray = JSON.parse(itemData);

    let count = 0;
    itemArray.forEach(function (itemValue, index) {
      if (itemArray != 0) {
        count += Number(itemValue.qty);
        itemCount.textContent = count;
      } else {
        itemCount.textContent = 0;
      }
    });
  }
}

let tbody = document.querySelector("#tbody");
if (tbody) {
  getData();
  function getData() {
    const itemData = localStorage.getItem(STORAGE_KEY);
    if (itemData) {
      let itemArray = JSON.parse(itemData);

      tbody.innerHTML = "";
      let n = 1;
      let total = 0;
      itemArray.forEach(function (itemValue, index) {
        const tr = document.createElement("tr");
        let name = itemValue.name;
        let price = itemValue.price;
        let qty = itemValue.qty;

        tr.innerHTML = `
                                    <td>${n++}</td>
                                    <td>${name}</td>
                                    <td>${price}</td>
                                    <td>
                                    <button class="btn btn-sm btn-outline-secondary min" data-index="${index}"> - </button>
                                    ${qty}
                                    <button class="btn btn-sm btn-outline-secondary max" data-index="${index}"> + </button>
                                    </td>
                                    <td>${price * qty}</td>        
                `;

        total += price * qty;
        tbody.appendChild(tr);
      });
      const tr = document.createElement("tr");
      tr.innerHTML = `
                            <td colspan= "4" align="center">Total</td>
                            <td>${total}</td>
            `;
      tbody.appendChild(tr);
    }
  }

  tbody.addEventListener("click", function (e) {
    const target = e.target;

    if (target.classList.contains('max')) {
      const key = target.dataset.index;

      const itemData = localStorage.getItem(STORAGE_KEY);
      if (itemData) {
        let itemArray = JSON.parse(itemData);

        itemArray.forEach(function (itemValue, index) {
          if (key == index) {
            itemValue.qty++;
          }
        });
        const itemString = JSON.stringify(itemArray);
        localStorage.setItem(STORAGE_KEY, itemString);
        getData();
        cartCount();
      }
    }

    if (target.classList.contains('min')) {
      const key = target.dataset.index;

      const itemData = localStorage.getItem(STORAGE_KEY);
      if (itemData) {
        let itemArray = JSON.parse(itemData);

        itemArray.forEach(function (itemValue, index) {
          if (key == index) {
            itemValue.qty--;
            if(itemValue.qty == 0) {
                let ans = confirm("Are You sure to remove?");
                if(ans) {
                    itemArray.splice(key,1);
                }else {
                    itemValue.qty = 1;
                }
            }
          }
        });
        const itemString = JSON.stringify(itemArray);
        localStorage.setItem(STORAGE_KEY, itemString);
        getData();
        cartCount();
      }
    }
  });
}

let orderNow = document.querySelector('#order');
if(orderNow) {
    orderNow.addEventListener('click',function(){
        let ans = confirm("Are you sure to order?");
        if(ans) {
            localStorage.clear(STORAGE_KEY);
            window.location.href = 'index.html';
        }
    })
}
