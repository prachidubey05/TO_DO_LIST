function add(){
  let t = document.getElementById("task");
  if(!t.value.trim()) return;

  let li = document.createElement("li");
  li.innerHTML = t.value + "<span onclick='this.parentElement.remove()' style='cursor:pointer;color:red'>✖</span>";
  
  document.getElementById("list").appendChild(li);
  t.value="";
}