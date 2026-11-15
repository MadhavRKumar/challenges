import assert from "node:assert/strict";

/**
 * Given rounds in a board game, where rounds[r][p] is the points player p
 * earned in round r, find the earliest round from which the eventual winner
 * is the sole leader at the end of every remaining round. Return the round
 * number (1-based), or -1 if the final score is tied.
 */
function comebackRound(rounds: number[][]): number {
    let winner = -1;
    let scores: { [index: number]: number } = {};
    let roundWinners: number[] = [];

    for (let r = 0; r < rounds.length; r++) {
        const round = rounds[r];

        for (let p = 0; p < round.length; p++) {
            const score = scores[p] ?? 0;
            scores[p] = score + round[p];
            const winnerScore = scores[winner] ?? 0;

            if (scores[p] === winnerScore) {
                winner = -1;
            }

            if (scores[p] > winnerScore) {
                winner = p;
            }
        }
        roundWinners.push(winner);
    }

    for (const s in scores) {
        if (parseInt(s) !== winner && scores[s] === scores[winner]) {
            return -1;
        }
    }

    for (let round = roundWinners.length - 1; round >= 0; round--) {
        if (winner === roundWinners[round]) {
            continue;
        }

        return round + 2;
    }

    return -1;
}

assert.equal(
    comebackRound([
        [5, 3, 2],
        [0, 5, 2],
        [4, 2, 2],
        [1, 3, 0],
    ]),
    2,
);

assert.equal(
    comebackRound([
        [4, 2],
        [1, 3],
        [2, 1],
    ]),
    3,
);

assert.equal(
    comebackRound([
        [4, 2],
        [1, 3],
    ]),
    -1,
);
