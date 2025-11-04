export function clearSVG(svg) {
  svg.innerHTML = '';
}

export function createCircle(svg, x, y, value, color = '#38bdf8') {
  const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  circle.setAttribute('cx', x);
  circle.setAttribute('cy', y);
  circle.setAttribute('r', 20);
  circle.setAttribute('fill', color);
  svg.appendChild(circle);

  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.setAttribute('x', x);
  text.setAttribute('y', y + 2);
  text.textContent = value;
  svg.appendChild(text);
}

export function createRect(svg, x, y, value, width = 50, height = 50, color = '#38bdf8') {
  const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  rect.setAttribute('x', x);
  rect.setAttribute('y', y);
  rect.setAttribute('width', width);
  rect.setAttribute('height', height);
  rect.setAttribute('fill', color);
  svg.appendChild(rect);

  const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
  text.setAttribute('x', x + width / 2);
  text.setAttribute('y', y + height / 2 + 3); // Adjust for better vertical centering
  text.textContent = value;
  svg.appendChild(text);
}
