let playerList = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    position: "Thủ môn",
    age: 16,
    transfer: 1400000,
    weakFoot: 1,
  },

  {
    id: 2,
    name: "Thân Văn A",
    position: "Tiền đạo",
    age: 25,
    transfer: 1600000,
    weakFoot: 2,
  },

  {
    id: 3,
    name: "Hà Đức D",
    position: "Hậu vệ",
    age: 20,
    transfer: 100000,
    weakFoot: 3,
  },

  {
    id: 4,
    name: "Thân Thị E",
    position: "Tiền vệ",
    age: 32,
    transfer: 1900000,
    weakFoot: 4,
  },

  {
    id: 5,
    name: "Nguyen Thu F",
    position: "Tiền đạo",
    age: 22,
    transfer: 20000000,
    weakFoot: 5,
  },
];

// Hàm thực hiện các chức năng
// Ham 1 hien thi danh sach doi bong
const displayPlayerList = (playerList) => {
  return playerList.map((player) => {
    alert(
      `ID: ${player.id} | Tên: ${player.name} | Vị trí: ${player.position} | Tuổi: ${player.age} | Giá trị chuyển nhượng: ${player.transfer} | Chân trái: ${player.weakFoot}`,
    );
  });
};

// Ham validate du lieu nhap
// Validate Id
const inputValId = (playerList) => {
  let id;
  let isDuplicate;
  do {
    id = +prompt("Nhâp vào ID cầu thủ : ");
    if (isNaN(id) || id <= 0) alert(`Lỗi ID phải là 1 số dương!!`);
    isDuplicate = playerList.some((player) => player.id === id);
    if (isDuplicate) {
      alert("Lỗi! ID đã tồn tại vui lòng nhập ID khác");
    }
  } while (isNaN(id) || id <= 0 || isDuplicate);
  return id;
};

// Validate Name
const inputValidName = (playerList) => {
  let name;
  let isCheckName;
  do {
    name = prompt("Nhập tên cầu thủ : ");
    if (name) name = name.toUpperCase().trim();
    isCheckName = playerList.some((player) => player.name === name);
    if (isCheckName) {
      alert(`Lỗi ! Tên đã tồn tại vui lòng nhập tên khác`);
    }
  } while (isCheckName);
  return name;
};

// Validate tuổi
const inputValidAge = () => {
  let age;
  do {
    age = +prompt("Nhập tuổi cầu thủ(Khoảng 16-41): ");
    if (isNaN(age) || age < 16 || age > 41) {
      alert(`Lỗi tuổi phải là số và trong khoảng [16-41]`);
    }
  } while (isNaN(age) || age < 16 || age > 41);
  return age;
};

// Valid Transfer
const inputValidTransfer = () => {
  let transfer;
  do {
    transfer = +prompt("Vui lòng giá trị chuyển nhượng (Là số >=0): ");
    if (isNaN(transfer) || transfer < 0) {
      alert(`Lỗi giá trị chuyển nhượng phải >=0`);
    }
  } while (isNaN(transfer) || transfer < 0);
  return transfer;
};

// Valid weakFoot
const inputValidWeakFoot = () => {
  let weakFoot;
  do {
    weakFoot = +prompt("Nhập vào độ thuận chân trái (Là số [0-5])");
    if (isNaN(weakFoot) || weakFoot < 0 || weakFoot > 5) {
      alert(`Lỗi! Độ thuận chân trái phải là số trong [0-5]`);
    }
  } while (isNaN(weakFoot) || weakFoot < 0 || weakFoot > 5);
  return weakFoot;
};

// Validate position
// const inputValidPosition = () => {
//   let position;
//   do {
//     position = prompt(`Nhập vào vị trí cầu thủ:`);
//     if(position) position=position.to
//   } while (condition);
// };
// Ham thuc hien chuc nang
// Ham 1 addPlayer()
const addPlayer = (playerList, newPlayer) => {
  playerList.push(newPlayer);
};

// Ham 2 removePlayer()
const removePlayer = (playerList) => {
  let name = prompt(`Nhập vào tên cầu thủ cần xóa: `);
  let nameToLowecase = name.toUpperCase().trim();
  let index = playerList.findIndex((player) => player.name === nameToLowecase);
  if (index !== -1) {
    playerList.splice(index, 1);
    return true;
  } else {
    return false;
  }
};

const updatePlayerInfro = (playerList, newPlayerInfor) => {
  let name = prompt(`Nhập vào tên cầu thủ cần cập nhật: `);
  let nameToLowecase = name.toUpperCase().trim();
  let index = playerList.findIndex((player) => player.name === nameToLowecase);
  if (index !== -1) {
    playerList[index] = newPlayerInfor.age;
    playerList[index] = newPlayerInfor.transfer;
    playerList[index] = newPlayerInfor.weakFoot;
    return true;
  } else {
    return false;
  }
};

const searchPlayer = (playerList, minX) => {
  return playerList.filter((player) => player.transfer >= minX);
};
// Thuc hien chức năng chính
let choice;
do {
  choice = +prompt(`
        Quản lý ĐỘI HÌNH CẦU THỦ NGOẠI HẠNG ANH
        ---------------------------------------------------
         1. Xem toàn bộ danh sách cầu thủ 
         2. Thêm cầu thủ mới
         3. Xóa cầu thủ
         4. Cập nhật thông tin cầu thủ
         5. Tìm kiếm cầu thủ
         6. Lọc cầu thủ theo vị trí + tổng giá trị chuyển nhượng vị trí
         7. Sắp xếp danh sách cầu thủ
         8. Thống kê đội bóng
         0. Thoát chương trình
        ------------------------------------------------------
        Nhập vào lựa chọn của bạn (0-8): 
`);
  switch (choice) {
    case 1:
      alert(`Danh sách đội bóng !`);
      displayPlayerList(playerList);
      break;
    case 2:
      let id = inputValId(playerList);
      let name = inputValidName(playerList);
      let age = inputValidAge();
      let transfer = inputValidTransfer();
      let weakFoot = inputValidWeakFoot();
      let position = prompt("Nhập vào vị trí cầu thủ: ");

      let newPlayer = { id, name, age, transfer, weakFoot, position };
      addPlayer(playerList, newPlayer);
      alert("Thêm cầu thủ thành công");
      break;
    case 3:
      let deleteName = prompt(`Nhập vào tên cầu thủ cần xóa: `);
      let nameToLowecase = deleteName.toUpperCase().trim();
      let isDelete = playerList.findIndex(
        (player) => player.name === nameToLowecase,
      );
      let check = confirm("Bạn có chắc muốn xóa ko? ");
      if (check) {
        if (isDelete !== -1) {
          removePlayer(playerList);
          alert(`Xóa thành công!!`);
        } else {
          alert(`Xóa cầu thủ ko thành công !!`);
        }
      } else {
        alert(`Ko xóa cẩu thủ`);
      }

      break;
    case 4:
      let nameUpdate = prompt("Nhập vào tên cần tìm kiếm: ");
      let indexUpdate = playerList.findIndex(
        (player) => player.name === nameUpdate,
      );
      if (indexUpdate !== -1) {
        let newwAge = inputValidAge();
        let newTransfer = inputValidTransfer();
        let newWeekFoot = inputValidWeakFoot();
        let newPlayerInfor = {
          id,
          name,
          age: newwAge,
          position,
          transfer: newTransfer,
          weakFoot: newWeekFoot,
        };
        updatePlayerInfro(playerList, newPlayerInfor);
        alert(`Cập nhât thông tin thành công!!`);
      } else {
        alert(`Cập nhật thất bại `);
      }
      break;
    case 5:
      let minX = +prompt("Nhập vào giá trị chuyển nhượng nhỏ nhất: ");
      let playerArray = searchPlayer(playerList, minX);
      console.log(`Danh sách cầu thủ tìm kiếm `);
      console.table(playerArray);
      break;
    case 6:
      break;
    case 7:
      break;
    case 8:
      break;
    case 0:
      alert("Thoát chương trình ! Hẹn gặp lại");
      break;
    default:
      alert(`Vui lòng chọn từ 0-8!!!`);
      break;
  }
} while (choice !== 0);
