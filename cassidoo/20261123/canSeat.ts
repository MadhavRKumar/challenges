import assert from "node:assert/strict";

type AdjMatrix = { [index: string]: string[] | undefined };
type Color = 0 | 1;
type Coloring = { [index: string]: Color | undefined };

/**
 *  You have two tables, a list of guests, and pairs of guests who can’t sit at
 *  the same table. Return true if you can seat everyone while respecting those
 *  pairs, or false otherwise.
 *
 *  This problem is essentially detecting whether a graph is bipartite which is
 *  equivalent to detecting if a graph has an odd-length cycle. This is also
 *  equivalent to whether or not a graph can be colored with two colors. The
 *  coloring approach is what we took here.
 */
function canSeat(guests: string[], badPairs: string[][]): boolean {
    const colors: Coloring = {};

    const matrix = makeAdjMatrix(badPairs);
    for (const guest of guests) {
        let bipartite = true;
        if (colors[guest] === undefined) {
            bipartite = dfs(guest, 0, matrix, colors);
        }

        if (bipartite === false) {
            return false;
        }
    }

    return true;
}

function makeAdjMatrix(badPairs: string[][]) {
    const matrix: AdjMatrix = {};

    for (const [first, second] of badPairs) {
        matrix[first] = matrix[first]?.concat(second) ?? [second];
        matrix[second] = matrix[second]?.concat(first) ?? [first];
    }

    return matrix;
}

function dfs(
    guest: string,
    color: Color,
    matrix: AdjMatrix,
    colors: Coloring,
): boolean {
    colors[guest] = color;

    let bipartite = true;
    for (const children of matrix[guest] || []) {
        if (colors[children] === undefined) {
            bipartite &&= dfs(children, switchColor(color), matrix, colors);
        } else {
            bipartite &&= colors[children] === switchColor(color);
        }
    }

    return bipartite;
}

function switchColor(color: Color) {
    if (color === 0) {
        return 1;
    }

    return 0;
}

assert.equal(
    canSeat(
        ["Ang", "Ben", "Cam"],
        [
            ["Ang", "Ben"],
            ["Ben", "Cam"],
        ],
    ),
    true,
);
assert.equal(
    canSeat(
        ["Ang", "Ben", "Cam"],
        [
            ["Ang", "Ben"],
            ["Ben", "Cam"],
            ["Cam", "Ang"],
        ],
    ),
    false,
);

assert.equal(
    canSeat(
        ["Ang", "Ben", "Cam", "Derek"],
        [
            ["Ang", "Ben"],
            ["Ben", "Cam"],
            ["Ben", "Derek"],
            ["Cam", "Derek"],
        ],
    ),
    false,
);
assert.equal(canSeat(["Ang", "Ben", "Cam"], []), true);
