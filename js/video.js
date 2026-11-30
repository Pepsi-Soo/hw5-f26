var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	// For Page loading
	video = document.querySelector("#player1");
	video.autoplay = false;
	video.loop = false;
	console.log("Autoplay is set to " + video.autoplay);
	console.log("Loop is set to " + video.loop);

	var volumeText = document.querySelector("#volume");
	var slider = document.querySelector("#slider");
	var muteButton = document.querySelector("#mute");

	function updateVolume() {
		volumeText.innerHTML = Math.round(video.volume * 100) + "%";
	}

	function changeVolume() {
		video.volume = slider.value / 100;
		console.log("Volume is " + video.volume);
		updateVolume();
	}

	// For Playing
	document.querySelector("#play").addEventListener("click", function() {
		console.log("Play Video");
		video.play();
		updateVolume();
	});

	// For Pause
	document.querySelector("#pause").addEventListener("click", function() {
		console.log("Pause Video");
		video.pause();
	});

	// For Slow Down
	document.querySelector("#slower").addEventListener("click", function() {
		video.playbackRate *= 0.9;
		console.log("Speed is " + video.playbackRate);
	});

	// For Speed Up
	document.querySelector("#faster").addEventListener("click", function() {
		video.playbackRate /= 0.9;
		console.log("Speed is " + video.playbackRate);
	});

	// For Skip Ahead
	document.querySelector("#skip").addEventListener("click", function() {
		if (video.currentTime + 10 >= video.duration) {
			video.currentTime = 0;
		} else {
			video.currentTime += 10;
		}
		console.log("Current location is " + video.currentTime);
	});

	// Mute or Unmute and update the button text
	muteButton.addEventListener("click", function() {
		if (video.muted) {
			video.muted = false;
			muteButton.innerHTML = "Mute";
		} else {
			video.muted = true;
			muteButton.innerHTML = "Unmute";
		}
	});

	// For Volume slider
	slider.addEventListener("input", changeVolume);
	slider.addEventListener("change", changeVolume);

	// For Styled
	document.querySelector("#vintage").addEventListener("click", function() {
		video.classList.add("oldSchool");
	});

	// For remove the oldSchool
	document.querySelector("#orig").addEventListener("click", function() {
		video.classList.remove("oldSchool");
	});
});