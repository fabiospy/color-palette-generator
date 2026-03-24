const $btn = document.querySelector("#generate-btn");
const $colorBox = document.querySelectorAll(".color");
const $text = document.querySelectorAll(".hex-value");
const $copys = document.querySelectorAll(".far");

$btn.addEventListener("click", () => {
	let randomColor = Math.floor(Math.random() * 0xffffff).toString(16);
	for (let i = 0; i < $colorBox.length; i++) {
		$text[i].textContent = "#" + randomColor;
		$colorBox[i].style.backgroundColor = "#" + randomColor;
		randomColor = Math.floor(Math.random() * 0xffffff).toString(16);
	}
});
for (let i = 0; i < $copys.length; i++) {
	$copys[i].addEventListener("click", () => {
		navigator.clipboard.writeText($text[i].textContent);
	});
}
