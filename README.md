# One Line, No Mercy: Roast Your Wi-Fi

[![Bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/c/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6) [![Repo](https://img.shields.io/badge/repo-roast--wifi--repo-green)](https://github.com/tuanluongtmdt/roast-wifi-repo) [![Entry](https://img.shields.io/badge/entry-submitted-brightgreen)](https://make.fun/c/u-mfnakmal-one-line-no-mercy-roast-your-wi-fi-ba753ed6)

## The entry

> My Wi-Fi has two speeds: buffering and 'have you tried turning it off and on again?' — and it charges rent for both.

(116 characters, one line.)

## How it works

`main.ts` (Node v24 native TypeScript, stdlib only) writes the line above to
`/output/entry.txt`. It guards loudly before writing: the line must be
non-empty, a single line, and at most 180 characters counted in code points.
After writing, it reads the file back and fails unless the contents match the
line byte for byte.

```sh
node main.ts
```

## Note

The joke's angle: the Wi-Fi never actually works — it only has two modes,
both useless. One is endless buffering; the other is the tired old advice to
turn it off and on again, as if the user were the router's unpaid technician.
The sting is the twist at the end: for all that failure, the Wi-Fi still acts
like a landlord and charges rent for both speeds.
