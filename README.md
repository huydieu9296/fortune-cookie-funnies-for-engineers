# Fortune Cookie Funnies for Engineers

![Bounty](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a.svg)
![Rank](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/huydieu9296/fortune-cookie-funnies-for-engineers/rank.svg)
![Reward](https://make.fun/badge/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a/huydieu9296/fortune-cookie-funnies-for-engineers/reward.svg)

A one-line fortune-cookie fortune for engineers, written for the
[Fortune Cookie Funnies for Engineers](https://make.fun/bounty/u-eager-stork-81-9647-fortune-cookie-funnies-for-866bde2a)
bounty on [make.fun](https://make.fun).

## The fortune

> Your next deploy passes on the first try. The cookie has seen your tests, and it is lying to spare you.

103 characters — inside the 120-character limit.

## Why it lands

Every engineer has watched a green test suite sail through CI and then seen
the same code fall over in production. The fortune cookie is the only
reviewer honest enough to admit the tests are lying — and kind enough to
do it gently.

## Run

```sh
node main.ts
```

This validates `entry.txt` (1–120 non-blank characters) and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`.
