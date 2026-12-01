"use strict";

const select = document.getElementById("process");
const tableRows = Array.from(document.querySelectorAll("#results tbody tr"));
const chart = document.getElementById("chart");

function drawComparison() {
  const selectedRows = tableRows.filter(row => row.cells[0].textContent === select.value);
  tableRows.forEach(row => {
    row.hidden = row.cells[0].textContent !== select.value;
  });
  const values = selectedRows.map(row => Number(row.cells[3].textContent));
  const highest = Math.max(...values);
  const title = document.createElement("h3");
  title.textContent = select.value + " · " + selectedRows[0].cells[1].textContent + " hours";
  chart.replaceChildren(title);

  selectedRows.forEach((row, index) => {
    const line = document.createElement("div");
    const label = document.createElement("span");
    const track = document.createElement("div");
    const fill = document.createElement("div");
    const value = document.createElement("span");
    line.className = "plotrow";
    label.textContent = row.cells[2].textContent;
    track.className = "track";
    track.setAttribute("aria-hidden", "true");
    fill.className = "fill";
    fill.style.width = (values[index] / highest * 100) + "%";
    track.append(fill);
    value.className = "value";
    value.textContent = values[index].toLocaleString("en-US", {minimumFractionDigits: 2, maximumFractionDigits: 2});
    line.append(label, track, value);
    chart.append(line);
  });

  const caption = document.createElement("figcaption");
  const baseline = Number(selectedRows.find(row => row.cells[2].textContent === "As-is").cells[3].textContent);
  const increased = Number(selectedRows.find(row => row.cells[2].textContent === "Increased").cells[3].textContent);
  caption.textContent = "Mean simulated wait in minutes. The increased scenario is " + (baseline - increased).toFixed(2) + " minutes below baseline.";
  chart.append(caption);
}

select.addEventListener("change", drawComparison);
drawComparison();
document.getElementById("controls").hidden = false;
