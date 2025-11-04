import { ArrayModule } from './array.js';
import { StackModule } from './stack.js';
import { QueueModule } from './queue.js';
import { BSTModule } from './bst.js';

const select = document.getElementById('structureSelect');
const controlsRoot = document.getElementById('structureControls');
const svg = document.getElementById('canvas');

let currentModule = null;

const modules = {
  array: ArrayModule,
  stack: StackModule,
  queue: QueueModule,
  bst: BSTModule
};

function loadModule(name) {
  if (currentModule && currentModule.destroy) currentModule.destroy();
  svg.innerHTML = '';
  controlsRoot.innerHTML = '';

  const module = modules[name];
  currentModule = module(svg, controlsRoot);
}

select.addEventListener('change', e => {
  loadModule(e.target.value);
});

loadModule('array'); // default
