/** TreeNode: node for a general tree. */

class TreeNode {
  constructor(val, children = []) {
    this.val = val;
    this.children = children;
  }
}

class Tree {
  constructor(root = null) {
    this.root = root;
  }

  /** sumValues(): add up all of the values in the tree. */

  sumValues() {

    if(this.root === null){
      //handles emtpy tree
      return 0;
    }

    let sum = this.root.val; //accumulator

    function sumFinder(node){
      for(let child of node.children){ //iterates over all of the children for a node
        sum += child.val 
        if(child.children.length > 0){ //recurse with the child as the root
          sumFinder(child);
        }
      }
    }
    sumFinder(this.root);
    return sum;
    
  }

  /** countEvens(): count all of the nodes in the tree with even values. */

  countEvens() {

     if(this.root === null){
      //handles emtpy tree
      return 0;
    }

    let count = this.root.val % 2 === 0 ? 1 : 0;

    function countFinder(node){
      for(let child of node.children){ //irates through all the children for a node
        if(child.val % 2 === 0) count++;
        
        if(child.children.length > 0){
          countFinder(child);
        }
      }
   }
    countFinder(this.root);
    return count;
  }

  /** numGreater(lowerBound): return a count of the number of nodes
   * whose value is greater than lowerBound. */

  numGreater(lowerBound) {
    
  if(this.root === null){
       return 0;
  }

  let count = this.root.val > lowerBound ? 1 : 0;

    function greaterFinder(node){
      for(let child of node.children){
        if(child.val > lowerBound) count++;
        if(child.children.length > 0){
          greaterFinder(child);
        }    
      }
    }

    greaterFinder(this.root);
    return count++
  }
}
  module.exports = { Tree, TreeNode };
