import { clearSVG } from './utils.js';

export function QueueModule(svg, controlsRoot) {
  let queue = [];

  controlsRoot.innerHTML = `
    <input id="qVal" type="number" placeholder="Value" />
    <button id="enqueue">Enqueue</button>
    <button id="dequeue">Dequeue</button>
    <button id="front">Front</button>
    <button id="clear">Clear</button>
  `;

  const render = () => {
    clearSVG(svg);
    queue.forEach((val, i) => {
      const x = 60 + i * 60;
      const y = 150;
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', x);
      rect.setAttribute('y', y);
      rect.setAttribute('width', 50);
      rect.setAttribute('height', 50);
      rect.setAttribute('fill', '#38bdf8');
      svg.appendChild(rect);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', x + 25);
      text.setAttribute('y', y + 28);
      text.textContent = val;
      svg.appendChild(text);
    });
  };

  controlsRoot.querySelector('#enqueue').onclick = () => {
    const val = parseInt(document.getElementById('qVal').value);
    if (!isNaN(val)) queue.push(val);
    render();
  };

  controlsRoot.querySelector('#dequeue').onclick = () => {
    queue.shift();
    render();
  };

  controlsRoot.querySelector('#front').onclick = () => {
    if (queue.length) alert(`Front: ${queue[0]}`);
    else alert('Queue is empty');
  };

  controlsRoot.querySelector('#clear').onclick = () => {
    queue = [];
    render();
  };

  render();
  return { destroy: () => clearSVG(svg) };
}
