import { clearSVG, createCircle } from './utils.js';

export function BSTModule(svg, controlsRoot) {
  class Node {
    constructor(value, x, y) {
      this.value = value;
      this.left = null;
      this.right = null;
      this.x = x;
      this.y = y;
    }
  }

  let root = null;

  controlsRoot.innerHTML = `
    <input id="bstVal" type="number" placeholder="Value" />
    <button id="insert">Insert</button>
    <button id="delete">Delete</button>
    <button id="search">Search</button>
    <button id="reset">Reset</button>
  `;

  const insert = (node, value, x, y, offset) => {
    if (!node) return new Node(value, x, y);
    if (value < node.value)
      node.left = insert(node.left, value, x - offset, y + 80, offset / 2);
    else if (value > node.value)
      node.right = insert(node.right, value, x + offset, y + 80, offset / 2);
    return node;
  };

  const findMin = node => (node.left ? findMin(node.left) : node);

  const deleteNode = (node, value) => {
    if (!node) return null;
    if (value < node.value) node.left = deleteNode(node.left, value);
    else if (value > node.value) node.right = deleteNode(node.right, value);
    else {
      if (!node.left && !node.right) return null;
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      const minNode = findMin(node.right);
      node.value = minNode.value;
      node.right = deleteNode(node.right, minNode.value);
    }
    return node;
  };

  const drawTree = node => {
    if (!node) return;
    if (node.left) {
      drawLine(node.x, node.y, node.left.x, node.left.y);
      drawTree(node.left);
    }
    if (node.right) {
      drawLine(node.x, node.y, node.right.x, node.right.y);
      drawTree(node.right);
    }
    createCircle(svg, node.x, node.y, node.value);
  };

  const drawLine = (x1, y1, x2, y2) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', x1);
    line.setAttribute('y1', y1);
    line.setAttribute('x2', x2);
    line.setAttribute('y2', y2);
    svg.appendChild(line);
  };

  const render = () => {
    clearSVG(svg);
    drawTree(root);
  };

  controlsRoot.querySelector('#insert').onclick = () => {
    const val = parseInt(document.getElementById('bstVal').value);
    if (!isNaN(val)) {
      root = insert(root, val, svg.clientWidth / 2, 60, svg.clientWidth / 4);
      render();
    }
  };

  controlsRoot.querySelector('#delete').onclick = () => {
    const val = parseInt(document.getElementById('bstVal').value);
    if (!isNaN(val)) {
      root = deleteNode(root, val);
      render();
    }
  };

  controlsRoot.querySelector('#search').onclick = () => {
    const val = parseInt(document.getElementById('bstVal').value);
    if (isNaN(val)) return;
    let node = root;
    while (node) {
      if (val === node.value) return alert('Found!');
      node = val < node.value ? node.left : node.right;
    }
    alert('Not found');
  };

  controlsRoot.querySelector('#reset').onclick = () => {
    root = null;
    render();
  };

  render();
  return { destroy: () => clearSVG(svg) };
}
