
/****************** YOUR NAME: Ricardo Latorre Angel ******************/

/****************** create variables ******************/

let modelName = "XYZ";
let duration = 0;


/****************** helper function ******************/

function recalculate() {
    let costLabel = document.getElementById("calculated-cost");

    if (modelName == "XYZ") {
        costLabel.innerHTML = duration * 100;
    }
    else if (modelName == "CPRG") {
        costLabel.innerHTML = duration * 213;
    }
}


/****************** model button logic ******************/

let modelButton = document.getElementById("model-button");

function changeModel() {
    let modelText = document.getElementById("model-text");

    if (modelName == "XYZ") {
        modelName = "CPRG";
        modelText.innerHTML = "Model CPRG";
    }
    else if (modelName == "CPRG") {
        modelName = "XYZ";
        modelText.innerHTML = "Model XYZ";
    }

    recalculate();
}

modelButton.addEventListener("click", changeModel);


/****************** duration button logic ******************/

let durationButton = document.getElementById("duration-button");

function changeDuration() {
    let durationText = document.getElementById("duration-text");

    duration = prompt("How many days would you like to rent the robot?");

    durationText.innerHTML = duration;

    recalculate();
}

durationButton.addEventListener("click", changeDuration);
