class TreeNode {
    value: number;
    left: TreeNode | null = null;
    right: TreeNode | null = null;

    constructor(value: number) {
        this.value = value;
    }
}

class BinarySearchTree {
    private root: TreeNode | null = null;

    insert(value: number): void {
        const node = new TreeNode(value);
        if (this.root === null) {
            this.root = node;
            return;
        }
        let current: TreeNode = this.root;
        while (true) {
            if (value < current.value) {
                if (current.left === null) { current.left = node; return; }
                current = current.left;
            } else {
                if (current.right === null) { current.right = node; return; }
                current = current.right;
            }
        }
    }

    search(value: number): boolean {
        let current = this.root;
        while (current !== null) {
            if (value === current.value) return true;
            current = value < current.value ? current.left : current.right;
        }
        return false;
    }

    update(oldValue: number, newValue: number): void {
        this.delete(oldValue);
        this.insert(newValue);
    }

    delete(value: number): void {
        this.root = this.deleteNode(this.root, value);
    }

    private deleteNode(node: TreeNode | null, value: number): TreeNode | null {
        if (node === null) return null;
        if (value < node.value) {
            node.left = this.deleteNode(node.left, value);
        } else if (value > node.value) {
            node.right = this.deleteNode(node.right, value);
        } else {
            if (node.left === null) return node.right;
            if (node.right === null) return node.left;
            let min = node.right;
            while (min.left !== null) min = min.left;
            node.value = min.value;
            node.right = this.deleteNode(node.right, min.value);
        }
        return node;
    }

    height(): number {
        return this.nodeHeight(this.root);
    }

    private nodeHeight(node: TreeNode | null): number {
        if (node === null) return 0;
        return 1 + Math.max(this.nodeHeight(node.left), this.nodeHeight(node.right));
    }
}

const bst = new BinarySearchTree();
[5, 3, 7, 1, 4, 6, 8].forEach(v => bst.insert(v));
console.log("search(4):", bst.search(4));
console.log("search(9):", bst.search(9));
console.log("height:", bst.height());
bst.delete(3);
console.log("search(3) after delete:", bst.search(3));
bst.update(7, 10);
console.log("search(10) after update:", bst.search(10));
