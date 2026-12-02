# Funniest One-Line Programmer Horoscope

[![make.fun](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![rank](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/WuYuanJie-211/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)
[![reward](https://make.fun/badge/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/WuYuanJie-211/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-programmer-horoscope-f27d40e7)

One line, a horoscope for a programmer — under 160 characters. The line is the whole work: no build, nothing runs.

The joke lands in three beats — a 4:59 p.m. typo fix, 12,000 customers emailed by 5:02, and the email itself, quoted word for word: 'test lol.'

## Entry

> Today at 4:59 p.m. you fix one typo on the website; by 5:02, 12,000 customers get your email: 'test lol.'

(105 characters.)

## Run

```sh
node main.ts
```

Writes the line to `/output/entry.txt` (mode 0644), with a length gate (under 160 characters), a read-back check, and a mode check.
