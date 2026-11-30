import assert from "node:assert/strict";

const DirectionMap = {
    N: "S",
    S: "N",
    W: "E",
    E: "W",
};

type Direction = keyof typeof DirectionMap | undefined;

/**
 * A hiking route is a list of "N", "S", "E", and "W" steps. Whenever two
 * adjacent steps go in opposite directions, they cancel each other out.
 * Repeatedly cancel such pairs until none remain, then return the simplified
 * route in order.
 */
function simplifyRoute(route: Direction[]): Direction[] {
    const stack: Direction[] = [];

    for (const direction of route) {
        const prev = stack.at(-1);

        if (directionsCancel(prev, direction)) {
            stack.pop();
            continue;
        }

        stack.push(direction);
    }

    return stack;
}

function directionsCancel(dir1: Direction, dir2: Direction) {
    if (dir1 === undefined) {
        return false;
    }

    return DirectionMap[dir1] === dir2;
}

assert.deepEqual(simplifyRoute(["N", "E", "W", "S", "W"]), ["W"]);
assert.deepEqual(simplifyRoute(["N", "N", "S", "E", "W", "W"]), ["N", "W"]);
assert.deepEqual(simplifyRoute(["N", "E", "W", "S"]), []);
assert.deepEqual(simplifyRoute(["N", "E", "S", "W"]), ["N", "E", "S", "W"]);
