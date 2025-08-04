let allData = [];

const saveData = () => {
  let nm = document.getElementById('name').value;
  let age = document.form.age.value;
  let sal = document.form.salary.value;
  let id = document.form.id.value;

  let data = JSON.parse(localStorage.getItem('user info'));
  allData = data;

  let len = data.length + 1 

  if (id !== '') {
    // update
    allData = data.map((i) => {
      if (i.id == id) {
        i.name = nm;
        i.age = age;
        i.salary = sal;
      }
      return i;
    });
  } else {
    // insert
    let obj = {
      id: len,
      name: nm,
      age: age,
      salary: sal
    };
    allData.push(obj);
  }

  document.form.reset();
  document.form.id.value = '';

  localStorage.setItem('user info', JSON.stringify(allData));
  dispData();
};

const dispData = () => {
  let data = JSON.parse(localStorage.getItem('user info'));
  let tr = '';
  data.map((i) => {
    tr += `<tr>
      <td>${i.id}</td>
      <td>${i.name}</td>
      <td>${i.age}</td>
      <td>${i.salary}</td>
      <td>
        <button onclick="editData(${i.id})">Edit</button>
        <button onclick="delData(${i.id})">Delete</button>
      </td>
    </tr>`;
  });
  document.getElementById('alldata').innerHTML = tr;
};


//delete
const delData = (id) => {
  let data = JSON.parse(localStorage.getItem('user info'));
  let res = data.filter((i) => i.id != id);


  let j = 1;
  let newData = res.map((i) => {
    i.id = j++;
    return i;
  });

  localStorage.setItem("user info", JSON.stringify(newData));
  dispData();
};
//edit
const editData = (id) => {
  let data = JSON.parse(localStorage.getItem('user info'));
  let res = data.find((i) => i.id == id);

  document.getElementById('name').value = res.name;
  document.form.age.value = res.age;
  document.form.salary.value = res.salary;
  document.form.id.value = id;
};

dispData();