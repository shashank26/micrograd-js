import * as treeify from "treeify";
import { Soma } from "./soma";

const constructTree = (soma: Soma, tree: any = {}): any => {
  tree[soma.Label] = {};
  if (soma.Operation) {
    tree[soma.Label][soma.Operation] = {};
  }
  for (let child of soma.Children) {
    constructTree(child, tree[soma.Label][soma.Operation]);
  }
  return tree;
};

export const Render = (soma: Soma) => {
  const tree = constructTree(soma);
  console.log(treeify.asTree(tree, true, false));
};
