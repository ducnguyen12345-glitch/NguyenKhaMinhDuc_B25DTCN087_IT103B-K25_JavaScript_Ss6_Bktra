let listName = ["Qúy, Nam, Lan, Hùng, Nam"];
let students = listName.split();
let reserve = students.reserve();

let search = listName.indexOf("Lan");

if(search !== -1) {
    console.log("Tên Lan tồn tại trong mảng");
    
}else{
    console.log("Tên Lan không tồn tại trong mảng");
    
}

let searchNam = listName.indexOf("Nam");
console.log(`Vị trí ${searchNam}`);



let listPrice = [100, 200, 300, 400];
let evenTotal = 0;
for(let i=0; i<listPrice.length; i = i+2){
    evenTotal = evenTotal + listPrice[i];
}
console.log("Tổng của các phần tử index chẵn: ", evenTotal);
