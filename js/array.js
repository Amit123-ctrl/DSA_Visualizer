import { clearSVG } from './utils.js';

export function ArrayModule(svg, controlsRoot) {
  let arr = [];

  controlsRoot.innerHTML = `
    <input id="arrVal" type="number" placeholder="Value" />
    <button id="push">Push</button>
    <button id="pop">Pop</button>
    <button id="search">Search</button>
    <button id="clear">Clear</button>
  `;

  const render = () => {
    clearSVG(svg);
    arr.forEach((val, i) => {
      const x = 60 + i * 60;
      const y = 100;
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

  controlsRoot.querySelector('#push').onclick = () => {
    const val = parseInt(document.getElementById('arrVal').value);
    if (!isNaN(val)) arr.push(val);
    render();
  };

  controlsRoot.querySelector('#pop').onclick = () => {
    arr.pop();
    render();
  };

  controlsRoot.querySelector('#search').onclick = () => {
    const val = parseInt(document.getElementById('arrVal').value);
    if (!isNaN(val)) alert(arr.includes(val) ? 'Found' : 'Not found');
  };

  controlsRoot.querySelector('#clear').onclick = () => {
    arr = [];
    render();
  };

  render();
  return { destroy: () => clearSVG(svg) };
}
