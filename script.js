let cards = [...document.querySelectorAll(".cards")];
const parentCard = document.querySelector("#parentCard");

let reset = document.querySelector("#resetBtn");
let turnBtn = document.querySelector("#turnBtn");

let p1 = document.querySelector("#p1point");
let p2 = document.querySelector("#p2point");

let whichPlayerBtn = document.querySelector("#turnBtn");

// IMPORTANT this is the duplicate nodelist of cards
// let dupCards = [...cards];

let valueGivenArr = [];

let turnCount = 0;

let urlcard1 = "";
let urlcard2 = "";

let e1;
let e2;
// let tempArr = [];

// NOTE total 9 img src
let picinfo = [
  "https://img.freepik.com/free-photo/3d-rendering-cartoon-boy_23-2150797600.jpg?semt=ais_hybrid&w=740&q=80",

  "https://img.freepik.com/free-photo/3d-cartoon-style-character_23-2151034019.jpg?semt=ais_hybrid&w=740&q=80",

  "https://img.freepik.com/free-photo/cute-ai-generated-cartoon-bunny_23-2150288872.jpg?w=360",

  "https://cdn.pixabay.com/photo/2023/04/21/15/04/cartoon-character-7942057_1280.jpg",

  "https://i.pinimg.com/736x/98/58/74/9858745cd157f2797065e639c5b3bf23.jpg",

  "https://media.istockphoto.com/id/1598719537/vector/teenage-samurai-girl-anime.jpg?s=612x612&w=0&k=20&c=yK7lT21o3E9ZayNdHaAPzjEsSWqcq4hIZklsGDMStuQ=",

  "https://cdn.mos.cms.futurecdn.net/v2/t:0,l:420,cw:1080,ch:1080,q:80,w:1080/kLrVvdXcJtrADurP9abxRZ.jpg",

  "https://www.whoa.in/download/cool-funny-images-mobile-wallpapers-hd-wallpapers-for-mobiles",

  "https://m.media-amazon.com/images/I/81mowZAL9vL._UF1000,1000_QL80_.jpg",
];

let checkPresent = (rndm = undefined) => {
  for (let i of valueGivenArr) {
    if (rndm == i) {
      return true;
    }
  }
  return false;
};

let checkWinner = () => {
  if (Number(p1.innerHTML) + Number(p2.innerHTML) == 18) {
    if (p1 > p2) {
      alert(`player1 is the winner`);
    } else {
      alert("player2 is the winner");
    }
  } else {
    return;
  }
};

let workAtcard1 = (e) => {
  urlcard1 = e.target.getAttribute("url");
};

let workAtcard2 = (e) => {
  urlcard2 = e.target.getAttribute("url");

  if (urlcard1 == urlcard2) {
    if (whichPlayerBtn.innerHTML == "player1") {
      p1.innerHTML = Number(p1.innerHTML) + 1;
    } else {
      p2.innerHTML = Number(p2.innerHTML) + 1;
    }
  } else {
    setTimeout(() => {
      e1.style.transform = `rotateY(-0.5turn)`;
      e1.style.filter = `brightness(0)`;

      e2.style.transform = `rotateY(-0.5turn)`;
      e2.style.filter = `brightness(0)`;

      if (whichPlayerBtn.innerHTML == "player1") {
        whichPlayerBtn.innerHTML = "player2";
        whichPlayerBtn.style.backgroundColor = "red";
        whichPlayerBtn.style.color = "white";
      } else {
        whichPlayerBtn.innerHTML = "player1";
        whichPlayerBtn.style.backgroundColor = "white";
        whichPlayerBtn.style.color = "red";
      }
    }, 1000);
  }

  turnCount = 0;
};

let renderCards = () => {
  console.log('render cards is ruuning')
  let crrIdx = 0;
  let idxCount = 1;
  let rndmIdx;

  for (let i = 1; i <= 36; i++) {
    rndmIdx = Math.floor(Math.random() * 36);

    // IMPORTANT <- this will find a unique card idx to which image haven't provided

    for (let k = 1; true; k++) {
      if (checkPresent(rndmIdx) === true) {
        rndmIdx = Math.floor(Math.random() * 36);
      } else {
        break;
      }
    }

    if (idxCount <= 4) {
      // cards[rndmIdx].style.backgroundImage = `url(${picinfo[crrIdx]})`;
      idxCount++;
    } else {
      idxCount = 2;
      crrIdx++;
      // cards[rndmIdx].style.backgroundImage = `url(${picinfo[crrIdx]})`;
    }

    cards[rndmIdx].style.backgroundImage = `url(${picinfo[crrIdx]})`;
    cards[rndmIdx].setAttribute("url", picinfo[crrIdx]);
    valueGivenArr.push(rndmIdx);
  }
};

setTimeout(() => {
  renderCards();
}, 500);

reset.addEventListener("click", (e) => {
  e.preventDefault();
  valueGivenArr = [];
  renderCards();
  p1.innerHTML = 0;
  p2.innerHTML = 0;

  whichPlayerBtn.innerHTML = "player1";

  cards.forEach((eachVal) => {
    eachVal.style.filter = `brightness(0)`;
    eachVal.style.transform=`rotate(-0.5turn)`
  });
});

parentCard.addEventListener("click", (e) => {
  if(e.target.className=='cards'){
    e.target.style.transform = `rotateY(0.5turn)`;
  e.target.style.filter = `brightness(1)`;

  turnCount += 1;

  if (turnCount == 1) {
    e1 = e.target;
    workAtcard1(e);
  }

  if (turnCount == 2) {
    e2 = e.target;
    workAtcard2(e);
    checkWinner();
  }
  }
});
