const wheel = document.getElementById("wheel");

const ball = document.getElementById("ball");
const spinButton = document.getElementById("spinButton");
const result = document.getElementById("result");


// ヨーロピアンルーレットの数字順
const numbers = [
0,
32, 15, 19, 4, 21, 2, 25, 17, 34,
6, 27, 13, 36, 11, 30, 8, 23, 10,
5, 24, 16, 33, 1, 20, 14, 31, 9,
22, 18, 29, 7, 28, 12, 35, 3, 26
];


// 赤
const redNumbers = [
1, 3, 5, 7, 9,
12, 14, 16, 18,
19, 21, 23, 25, 27,
30, 32, 34, 36
];


// ルーレット中心
const cx = 250;
const cy = 250;


// ポケットの外側
const outerRadius = 235;


// ポケットの内側
const innerRadius = 75;


// 1ポケットの角度
const slotAngle = 360 / numbers.length;


// SVG名前空間
const SVG_NS = "http://www.w3.org/2000/svg";


// 度→ラジアン
function rad(degree) {
return degree * Math.PI / 180;
}


// 円周上の座標
function point(radius, angle) {

return {
x: cx + radius * Math.cos(rad(angle)),
y: cy + radius * Math.sin(rad(angle))
};

}


// 扇形を作る
function createPocket(startAngle, endAngle, color, number) {

const outerStart =
point(outerRadius, startAngle);

const outerEnd =
point(outerRadius, endAngle);

const innerStart =
point(innerRadius, startAngle);

const innerEnd =
point(innerRadius, endAngle);


/*
* SVGの扇形
*/
const path = document.createElementNS(
SVG_NS,
"path"
);


const pathData = `
M ${innerStart.x} ${innerStart.y}
L ${outerStart.x} ${outerStart.y}
A ${outerRadius} ${outerRadius} 0 0 1
${outerEnd.x} ${outerEnd.y}
L ${innerEnd.x} ${innerEnd.y}
A ${innerRadius} ${innerRadius} 0 0 0
${innerStart.x} ${innerStart.y}
Z
`;


path.setAttribute("d", pathData);

path.setAttribute(
"fill",
color
);

path.setAttribute(
"stroke",
"#d6b64c"
);

path.setAttribute(
"stroke-width",
"1.5"
);


wheel.appendChild(path);


/*
* 数字
*/

const middleAngle =
(startAngle + endAngle) / 2;


const textRadius = 200;


const textPosition =
point(textRadius, middleAngle);


const text =
document.createElementNS(
SVG_NS,
"text"
);


text.setAttribute(
"x",
textPosition.x
);

text.setAttribute(
"y",
textPosition.y
);


text.setAttribute(
"class",
"pocket-text"
);


text.textContent = number;


wheel.appendChild(text);

}


// 37個のポケットを生成
numbers.forEach((number, index) => {

/*
* 上を0番目にする
*/
const centerAngle =
-90 + index * slotAngle;


const startAngle =
centerAngle - slotAngle / 2;


const endAngle =
centerAngle + slotAngle / 2;


let color;


if (number === 0) {

color = "#087f23";

}
else if (redNumbers.includes(number)) {

color = "#c62828";

}
else {

color = "#151515";

}


createPocket(
startAngle,
endAngle,
color,
number
);

});


// 球の回転
let currentRotation = 0;

let spinning = false;


spinButton.addEventListener("click", () => {

if (spinning) return;


spinning = true;

spinButton.disabled = true;

result.textContent = "回転中……";


/*
* 当選番号
*/
const winningIndex =
Math.floor(
Math.random() * numbers.length
);


const winningNumber =
numbers[winningIndex];


/*
* 当選ポケットの角度
*/
const targetAngle =
winningIndex * slotAngle;


/*
* 球を何周させるか
*/
const rotations = 8;


const finalRotation =
currentRotation
+ rotations * 360
+ targetAngle;


/*
* 球を回す
*/
ball.style.transition =
"transform 6s cubic-bezier(0.12, 0.8, 0.25, 1)";


ball.style.transform =
`translate(-50%, -50%)
rotate(${finalRotation}deg)
translateY(-205px)`;


currentRotation =
finalRotation;


/*
* 結果
*/
setTimeout(() => {

result.textContent =
"結果：" + winningNumber;


spinning = false;

spinButton.disabled = false;

}, 6000);

});