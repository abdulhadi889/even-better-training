"use strict";

// Minimal find_path used by the vendored QR encoder. Same contract as dijkstrajs.
function singleSourceShortestPaths(graph, start, destination) {
  const predecessors = {};
  const costs = { [start]: 0 };
  const open = { [start]: true };

  while (true) {
    let closest;
    let cost = Infinity;
    for (const node of Object.keys(open)) {
      if (costs[node] < cost) {
        cost = costs[node];
        closest = node;
      }
    }
    if (closest === undefined) break;
    delete open[closest];
    if (closest === destination) break;
    const neighbors = graph[closest] || {};
    for (const next of Object.keys(neighbors)) {
      const nextCost = costs[closest] + neighbors[next];
      if (costs[next] === undefined || nextCost < costs[next]) {
        costs[next] = nextCost;
        open[next] = true;
        predecessors[next] = closest;
      }
    }
  }

  if (destination !== undefined && costs[destination] === undefined) {
    throw new Error(`Could not find a path from ${start} to ${destination}.`);
  }
  return predecessors;
}

function extractPath(predecessors, destination) {
  const nodes = [];
  let current = destination;
  while (current) {
    nodes.push(current);
    current = predecessors[current];
  }
  nodes.reverse();
  return nodes;
}

exports.find_path = function findPath(graph, start, destination) {
  return extractPath(singleSourceShortestPaths(graph, start, destination), destination);
};
