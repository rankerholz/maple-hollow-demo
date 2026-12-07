# City of Maple Hollow, MN: accessibility demo site

**This is a fictional city.** The site is built to test and demo the [AuditAble](https://www.auditable.co) accessibility scanner. Its "broken" version intentionally fails every WCAG 2.1 and 2.2 Level A and AA success criterion.

Live site: https://rankerholz.github.io/maple-hollow-demo/

## Switch the live version

1. Open **Actions → Switch site state → Run workflow**.
2. Choose `broken`, `partial` or `fixed`, then select **Run workflow**.
3. The live site updates in about a minute. The footer shows "Test lab state: …" so you can confirm which version is live.

| State | What it shows |
|---|---|
| `broken` | Every planted violation (104 checks across all 56 WCAG 2.x A/AA criteria) |
| `partial` | Quick wins fixed (alt text, contrast, labels, page titles, language, landmarks); 79 remain |
| `fixed` | Everything remediated; axe-core reports zero violations |

A typical demo runs scan (`broken`), switch to `fixed`, rescan, then reset to `broken`.

Do not edit `states/` by hand. It is generated from a private source repo.
