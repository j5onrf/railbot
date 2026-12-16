class TreeNode:
    def __init__(self, key):
        self.key = key
        self.left = None
        self.right = None


class BinarySearchTree:
    def __init__(self):
        self.root = None

    def insert(self, key):
        """Insert a node with the given key into the BST."""
        if self.root is None:
            self.root = TreeNode(key)
        else:
            self._insert_recursive(self.root, key)

    def _insert_recursive(self, node, key):
        if key < node.key:
            if node.left is None:
                node.left = TreeNode(key)
            else:
                self._insert_recursive(node.left, key)
        elif key > node.key:
            if node.right is None:
                node.right = TreeNode(key)
            else:
                self._insert_recursive(node.right, key)
        # if key == node.key: duplicate ignored

    def search(self, key):
        """Search for a node with the given key. Returns the node if found, else None."""
        return self._search_recursive(self.root, key)

    def _search_recursive(self, node, key):
        if node is None or node.key == key:
            return node
        if key < node.key:
            return self._search_recursive(node.left, key)
        return self._search_recursive(node.right, key)

    def __str__(self):
        """In-order traversal string representation."""
        result = []
        self._inorder(self.root, result.append)
        return " -> ".join(str(k) for k in result)

    def _inorder(self, node, visit):
        if node is not None:
            self._inorder(node.left, visit)
            visit(node.key)
            self._inorder(node.right, visit)