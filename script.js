const input = document.getElementById("scoreInput");
const scoreDisplay = document.getElementById("score");
const bar = document.getElementById("bar");

let current = 100;
let running = false;

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

/* Tick sound */

function playTick() {

	const osc = audioCtx.createOscillator();
	const gain = audioCtx.createGain();

	osc.type = "triangle";      // softer waveform
	osc.frequency.value = 650;  // lower pitch

	gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 0.01);
	gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.07);

	osc.connect(gain);
	gain.connect(audioCtx.destination);

	osc.start();
	osc.stop(audioCtx.currentTime + 0.07);

}

/* Ding sound */

function playDing() {

	const osc = audioCtx.createOscillator();
	const gain = audioCtx.createGain();

	osc.type = "sine";
	osc.frequency.setValueAtTime(1300, audioCtx.currentTime);

	gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
	gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.7);

	osc.connect(gain);
	gain.connect(audioCtx.destination);

	osc.start();
	osc.stop(audioCtx.currentTime + 0.7);

}

function playBuzz() {

	const osc = audioCtx.createOscillator();
	const gain = audioCtx.createGain();

	osc.type = "sawtooth";          // harsher buzzer sound
	osc.frequency.setValueAtTime(140, audioCtx.currentTime);

	gain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.3, audioCtx.currentTime + 0.02);
	gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.6);

	osc.connect(gain);
	gain.connect(audioCtx.destination);

	osc.start();
	osc.stop(audioCtx.currentTime + 0.6);

}

/* Input */

input.addEventListener("keypress", function (e) {

	if (e.key === "Enter") {

		let value = input.value.trim();
		let target = parseInt(value);

		input.value = "";

		const board = document.querySelector(".score-board");

		board.classList.remove("pointless");
		board.classList.remove("incorrect");

		/* incorrect input */

		if (isNaN(target) || target < 0 || target > 100) {

			board.classList.add("incorrect");

			playBuzz();   // add this line

			setTimeout(() => {
				board.classList.remove("incorrect");
				input.focus();
			}, 2000);

			return;
		}

		/* correct input */

		startAnimation(target);

	}

});

function startAnimation(target) {

	if (running) return;

	running = true;
	current = 100;

	document.querySelector(".score-board").classList.remove("pointless");
	bar.style.height = "100%";

	animateStep(target);

}

function animateStep(target) {

	if (current <= target) {

		running = false;

		playDing();

		if (target === 0) {
			document.querySelector(".score-board").classList.add("pointless");
		}

		return;

	}

	current--;

	scoreDisplay.innerText = current;

	let percent = current / 100;
	bar.style.height = (percent * 100) + "%";

	playTick();

	/* slower timing */

	// let distance = current - target;

	// let delay;

	// if (distance > 40) delay = 40;
	// else if (distance > 20) delay = 70;
	// else if (distance > 10) delay = 110;
	// else if (distance > 5) delay = 160;
	// else delay = 230;
	const delay = 60;

	setTimeout(() => animateStep(target), delay);

}