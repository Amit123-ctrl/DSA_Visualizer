import { clearSVG } from './utils.js';

export function StackModule(svg, controlsRoot) {
  let stack = [];

  controlsRoot.innerHTML = `
    <input id="stVal" type="number" placeholder="Value" />
    <button id="push">Push</button>
    <button id="pop">Pop</button>
    <button id="peek">Peek</button>
    <button id="clear">Clear</button>
  `;

  const render = () => {
    clearSVG(svg);
    stack.forEach((val, i) => {
      const x = 200;
      const y = 300 - i * 60;
      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', x);
      rect.setAttribute('y', y);
      rect.setAttribute('width', 100);
      rect.setAttribute('height', 50);
      rect.setAttribute('fill', '#38bdf8');
      svg.appendChild(rect);

      const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      text.setAttribute('x', x + 50);
      text.setAttribute('y', y + 28);
      text.textContent = val;
      svg.appendChild(text);
    });
  };

  controlsRoot.querySelector('#push').onclick = () => {
    const val = parseInt(document.getElementById('stVal').value);
    if (!isNaN(val)) stack.push(val);
    render();
  };

  controlsRoot.querySelector('#pop').onclick = () => {
    stack.pop();
    render();
  };

  controlsRoot.querySelector('#peek').onclick = () => {
    if (stack.length) alert(`Top: ${stack[stack.length - 1]}`);
    else alert('Stack is empty');
  };

  controlsRoot.querySelector('#clear').onclick = () => {
    stack = [];
    render();
  };

  render();
  return { destroy: () => clearSVG(svg) };
}
