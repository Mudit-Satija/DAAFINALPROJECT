class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BinarySearchTree {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const node = new TreeNode(value);

    if (!this.root) {
      this.root = node;
      return true;
    }

    let current = this.root;
    while (true) {
      if (value === current.value) {
        return false;
      }

      if (value < current.value) {
        if (!current.left) {
          current.left = node;
          return true;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = node;
          return true;
        }
        current = current.right;
      }
    }
  }

  search(value) {
    let current = this.root;

    while (current) {
      if (value === current.value) return true;
      current = value < current.value ? current.left : current.right;
    }

    return false;
  }

  delete(value) {
    const removeNode = (node, target) => {
      if (!node) return null;

      if (target < node.value) {
        node.left = removeNode(node.left, target);
        return node;
      }

      if (target > node.value) {
        node.right = removeNode(node.right, target);
        return node;
      }

      if (!node.left && !node.right) return null;
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      let successor = node.right;
      while (successor.left) successor = successor.left;
      node.value = successor.value;
      node.right = removeNode(node.right, successor.value);
      return node;
    };

    if (!this.search(value)) return false;
    this.root = removeNode(this.root, value);
    return true;
  }

  inorder() {
    const out = [];
    const dfs = (node) => {
      if (!node) return;
      dfs(node.left);
      out.push(node.value);
      dfs(node.right);
    };
    dfs(this.root);
    return out;
  }

  preorder() {
    const out = [];
    const dfs = (node) => {
      if (!node) return;
      out.push(node.value);
      dfs(node.left);
      dfs(node.right);
    };
    dfs(this.root);
    return out;
  }

  postorder() {
    const out = [];
    const dfs = (node) => {
      if (!node) return;
      dfs(node.left);
      dfs(node.right);
      out.push(node.value);
    };
    dfs(this.root);
    return out;
  }

  clear() {
    this.root = null;
  }
}

const bst = new BinarySearchTree();

const valueInput = document.getElementById("valueInput");
const statusText = document.getElementById("status");
const resultText = document.getElementById("result");
const treeContainer = document.getElementById("treeContainer");

const setStatus = (message, isError = false) => {
  statusText.textContent = message;
  statusText.style.color = isError ? "#9a3412" : "#2a7f62";
};

const setResult = (message = "") => {
  resultText.textContent = message;
};

const getInputValue = () => {
  const raw = valueInput.value.trim();
  if (raw === "") {
    setStatus("Please enter a value.", true);
    return null;
  }

  const value = Number(raw);
  if (!Number.isFinite(value) || !Number.isInteger(value)) {
    setStatus("Enter a valid integer.", true);
    return null;
  }

  return value;
};

const renderTreeNode = (node) => {
  const nodeEl = document.createElement("div");
  nodeEl.className = "node";

  const valueEl = document.createElement("div");
  valueEl.className = "value";
  valueEl.textContent = String(node.value);
  nodeEl.appendChild(valueEl);

  if (node.left || node.right) {
    const childrenEl = document.createElement("div");
    childrenEl.className = "children";

    if (node.left) {
      childrenEl.appendChild(renderTreeNode(node.left));
    } else {
      const empty = document.createElement("div");
      empty.className = "placeholder";
      childrenEl.appendChild(empty);
    }

    if (node.right) {
      childrenEl.appendChild(renderTreeNode(node.right));
    } else {
      const empty = document.createElement("div");
      empty.className = "placeholder";
      childrenEl.appendChild(empty);
    }

    nodeEl.appendChild(childrenEl);
  }

  return nodeEl;
};

const renderTree = () => {
  treeContainer.innerHTML = "";

  if (!bst.root) {
    treeContainer.textContent = "Tree is empty.";
    return;
  }

  const treeEl = document.createElement("div");
  treeEl.className = "tree";
  treeEl.appendChild(renderTreeNode(bst.root));
  treeContainer.appendChild(treeEl);
};

document.getElementById("insertBtn").addEventListener("click", () => {
  const value = getInputValue();
  if (value === null) return;

  const inserted = bst.insert(value);
  if (inserted) {
    setStatus(`Inserted ${value}.`);
    setResult("");
    renderTree();
  } else {
    setStatus(`Value ${value} already exists.`, true);
  }
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  const value = getInputValue();
  if (value === null) return;

  const deleted = bst.delete(value);
  if (deleted) {
    setStatus(`Deleted ${value}.`);
    setResult("");
    renderTree();
  } else {
    setStatus(`Value ${value} not found.`, true);
  }
});

document.getElementById("searchBtn").addEventListener("click", () => {
  const value = getInputValue();
  if (value === null) return;

  const found = bst.search(value);
  setStatus(found ? `Value ${value} found.` : `Value ${value} not found.`, !found);
  setResult("");
});

document.getElementById("clearBtn").addEventListener("click", () => {
  bst.clear();
  setStatus("Tree cleared.");
  setResult("");
  renderTree();
});

document.getElementById("inorderBtn").addEventListener("click", () => {
  setResult(`Inorder: ${bst.inorder().join(" -> ") || "(empty)"}`);
});

document.getElementById("preorderBtn").addEventListener("click", () => {
  setResult(`Preorder: ${bst.preorder().join(" -> ") || "(empty)"}`);
});

document.getElementById("postorderBtn").addEventListener("click", () => {
  setResult(`Postorder: ${bst.postorder().join(" -> ") || "(empty)"}`);
});

renderTree();
