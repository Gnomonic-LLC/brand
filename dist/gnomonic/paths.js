// The drawings, copied from the master files in svg/ (this folder). If a master changes, change it here too.
/** The symbol, on a 100 x 60 grid, stroke 14. Two-colour: the frame plus a separate crossbar. */
export const SYMBOL = {
    viewBox: "0 0 100 60",
    stroke: 14,
    frame: "M100 7H15A8 8 0 0 0 7 15V45A8 8 0 0 0 15 53H85A8 8 0 0 0 93 45V23",
    bar: "M50 30H86",
    // One colour: the frame and crossbar as one line.
    mono: "M100 7H15A8 8 0 0 0 7 15V45A8 8 0 0 0 15 53H85A8 8 0 0 0 93 45V30H50",
};
/** The heavier symbol for 16-63 px, one colour, stroke 16. */
export const SYMBOL_SMALL = {
    viewBox: "0 0 100 60",
    stroke: 16,
    mono: "M100 8H16A8 8 0 0 0 8 16V44A8 8 0 0 0 16 52H84A8 8 0 0 0 92 44V30H50",
};
/** Below this many pixels wide, the symbol is one colour and uses SYMBOL_SMALL. */
export const SMALL_BELOW = 64;
/** The wordmarks, 60 units tall: filled letters (N, M, N, I) and stroked ones (G, O, O, C). */
export const WORDMARK = {
    primary: {
        width: 952,
        filled: [
            "M144 60V0H158.3L210 50.28V0H220V60H205.7L154 9.72V60Z",
            "M408 60V0H420L454 51L488 0H500V60H490V15L460 60H448L418 15V60Z",
            "M688 60V0H702.3L754 50.28V0H764V60H749.7L698 9.72V60Z",
            "M808 0H818V60H808Z",
        ],
        stroked: [
            "M100 5H24A19 19 0 0 0 5 24V36A19 19 0 0 0 24 55H76A19 19 0 0 0 95 36V30H52",
            "M288 5H340A19 19 0 0 1 359 24V36A19 19 0 0 1 340 55H288A19 19 0 0 1 269 36V24A19 19 0 0 1 288 5Z",
            "M568 5H620A19 19 0 0 1 639 24V36A19 19 0 0 1 620 55H568A19 19 0 0 1 549 36V24A19 19 0 0 1 568 5Z",
            "M952 5H884A19 19 0 0 0 865 24V36A19 19 0 0 0 884 55H952",
        ],
    },
    compact: {
        width: 770,
        filled: [
            "M118 60V0H132.3L184 50.28V0H194V60H179.7L128 9.72V60Z",
            "M330 60V0H342L376 51L410 0H422V60H412V15L382 60H370L340 15V60Z",
            "M558 60V0H572.3L624 50.28V0H634V60H619.7L568 9.72V60Z",
            "M652 0H662V60H652Z",
        ],
        stroked: [
            "M100 5H24A19 19 0 0 0 5 24V36A19 19 0 0 0 24 55H76A19 19 0 0 0 95 36V30H52",
            "M236 5H288A19 19 0 0 1 307 24V36A19 19 0 0 1 288 55H236A19 19 0 0 1 217 36V24A19 19 0 0 1 236 5Z",
            "M464 5H516A19 19 0 0 1 535 24V36A19 19 0 0 1 516 55H464A19 19 0 0 1 445 36V24A19 19 0 0 1 464 5Z",
            "M770 5H702A19 19 0 0 0 683 24V36A19 19 0 0 0 702 55H770",
        ],
    },
    stroke: 10,
};
