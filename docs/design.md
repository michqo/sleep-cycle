# Sleep calculator design

A compact, single-column utility using Miqal's published 0.2.0 paper/charcoal,
teal and Geist foundation. A small heading, three modes, one native time input
and one explicit Calculate button are the main interface. Three plain result
cards show estimated times, dates, durations and cycle counts. No selected cycle,
timeline, calendar export, wind-down controls, date picker or decorative hero.

Results appear only on submission. Input and sleep-latency edits clear the old
result and ask the user to calculate again. Mode changes clear results. Sleep
now uses a timestamp captured on submission, with no background updates. Dates
are relative to that captured calculation. The clock format only changes display.

Options is closed initially. Sleep latency and clock format remain local browser
preferences, alongside English/Slovak and the theme. Existing preference records
remain readable; obsolete wind-down values are ignored. Calculations and timing
remain device-local. The small method note links to NHLBI's explanation.

This supersedes the initial October 5 planner design in response to review:
keep the utility easy to understand and make every recalculation intentional.
Portfolio retains its normal app row and native screenshot disclosure, with
localized factual copy and a current screenshot.
