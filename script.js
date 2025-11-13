const chart = document.getElementById("myChart");
const MSEtext = document.getElementById("MSE");
const resetBtn = document.getElementById("resetButton");
const playButton = document.getElementById("playButton");
const chart2 = document.getElementById("myChart");

let m = 0;
let b = 0;
let data = generateData();
let loss = []
let learnrate = 0;
let iteration = 0;
document.getElementById("init").style.display = 'none'

document.getElementById("learnRate").addEventListener("input", function(){
    learnrate = document.getElementById("learnRate").value
    document.getElementById("learnRateText").textContent = learnrate

})

playButton.addEventListener("click", function() {
    if(learnrate == 0){
        document.getElementById("init").style.display = 'block'
    } else
        document.getElementById("init").style.display = 'none'
    
    playButton.style.display = 'none';
    setInterval(refreshChart, 250);
    setInterval(plotLoss, 1000)
});

resetBtn.addEventListener("click", function() {
    location.reload()
});



const lineChart = new Chart(chart, {
    type: 'scatter',
    data: {
        labels: generateLabels(),
        datasets: [
            { label: 'Targets', data: data },
            { label: 'Line', type: 'line', data: getOutputs() },
            { label: 'Loss', type: 'line', data: []}
        ]
    }
});



function generateData() {
    let sampleData = [];
    for (let i = 0; i < 100; i++) {
        sampleData[i] = (1 * i * + 1) + (Math.random());
    }
    return sampleData;
}

function generateLabels() {
    let labels = [];
    for (let i = 0; i < 100; i++) {
        labels[i] = i;
    }
    return labels;
}

function MSE() {
    let error = 0;
    for (let i = 0; i < data.length; i++) {
        
        error += Math.pow(data[i] - (m * i + b), 2);

        
    }
    
    return error / data.length;
}

function getOutputs() {
    let outputs = [];
    for (let i = 0; i < data.length; i++) {
        outputs[i] = m * i + b;
    }
    return outputs;
}

function fit() {
    let mGrad = 0;
    let bGrad = 0;

    for (let i = 0; i < data.length; i++) {
        let predicted = m * i + b;
        let error = data[i] - predicted;
        mGrad += -2 * error * i;
        bGrad += -2 * error;
    }

    m = m - (mGrad / data.length) * learnrate;
    b = b - (bGrad / data.length) * learnrate;
}

function refreshChart() {
    fit();
    lineChart.data.datasets[1].data = getOutputs();
    
    
    
    lineChart.update();
    
}
let oldMSE = MSE()
function plotLoss(){
    if(oldMSE != MSE()){
    loss.push(MSE() / 100)
    lineChart.data.datasets[2].data = loss;
    oldMSE = MSE()
    }else
        return
    
}


