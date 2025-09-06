function main() {
    const canvas = document.getElementById("mycanvas");
    console.assert(canvas, "Ошибочка");
    const ctx = canvas.getContext("2d");

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const maxValue = 500;
    const gridSteps = 5;
    const radius = 180;

    const months = ["Январь", "Февраль", "Март", "Aпрель",
                    "Май", "Июнь", "Июль", "Август",
                    "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];
    
    data = [];
    for (let i = 0; i < 12; i++) {
        data.push(Math.random() * maxValue);
    }

    drawGrid(ctx, gridSteps, radius, centerX, centerY);

    drawMonthLabels(ctx, months, radius, centerX, centerY);

    drawDataLines(ctx, data, radius, maxValue, centerX, centerY);
    
    drawDataPoints(ctx, data, radius, maxValue, centerX, centerY);

}

function drawGrid(ctx, gridSteps, radius, centerX, centerY) {
    ctx.strokeStyle = "#535151ff"
    ctx.textAlign = "right"
    ctx.font = "12px Arial"

    for (let i = 1; i <= gridSteps; i++) {
        let currentRadius = (radius * i) / gridSteps;
        ctx.beginPath();
        ctx.arc(centerX, centerY, currentRadius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillText((i * 1000).toString() + "K $", centerX, centerY - currentRadius - 4)
    }


    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
        let angle = (Math.PI * 2) / 12 * i;
        let x = centerX + radius * Math.cos(angle);
        let y = centerY + radius * Math.sin(angle);

        ctx.moveTo(centerX, centerY);
        ctx.lineTo(x, y);
    }
    ctx.stroke();
}

function drawMonthLabels(ctx, months, radius, centerX, centerY) {
    ctx.font = "12px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    let tempRadius = radius + 30

    for (let i = 0; i < 12; i++) {
        let angle = (Math.PI * 2) / 12 * i;
        let x = centerX + tempRadius * Math.cos(angle);
        let y = centerY + tempRadius * Math.sin(angle);

        ctx.fillText(months[i], x, y);
    }
}

function drawDataLines(ctx, data, radius, maxValue, centerX, centerY) {
    ctx.strokeStyle = "rgba(255, 0, 0, 0.7)"
    ctx.fillStyle = "rgba(255, 0, 0, 0.2)"
    ctx.lineWidth = 2

    ctx.beginPath()
    for (let i  = 0; i < data.length; i++) {
        let angle = (Math.PI * 2) / 12 * i;
        let tempRadius = radius * data[i] / maxValue;
        let x = centerX + tempRadius * Math.cos(angle);
        let y = centerY + tempRadius * Math.sin(angle);

        if (i === 0) { ctx.moveTo(x, y); }
        else { ctx.lineTo(x, y); }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

function drawDataPoints(ctx, data, radius, maxValue, centerX, centerY) {
    ctx.fillStyle = "rgba(255, 0, 0, 1)"
    ctx.font = "10px Arial"

    for (let i  = 0; i < data.length; i++) {
        let angle = (Math.PI * 2) / 12 * i;
        let tempRadius = radius * data[i] / maxValue;
        let x = centerX + tempRadius * Math.cos(angle);
        let y = centerY + tempRadius * Math.sin(angle);

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "10px Arial";
        ctx.fillStyle = "black"
        ctx.fillText(Math.round(data[i] * 10).toString(), x, y - 15);
        ctx.fillStyle = "rgba(255, 0, 0, 1)";
    }
}

window.onload = main;