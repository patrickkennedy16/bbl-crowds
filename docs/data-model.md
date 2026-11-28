# Match data model

## Source and coverage
The match archive is generated from the cleaned `Master Data` sheet in the BBL Crowds 2.0 workbook: 684 records across BBL|01–BBL|15.

The complete match archive is stored at `public/data/matches.json.gz`. It is gzip-compressed JSON. The payload contains a `fields` array and a `rows` array; each row follows the field order.

## Match fields
- `id`: stable key built from season, match date and source game label. Semi-finals can share a game label, so the date is part of the key.
- `season`, `game`, `date`, `match_type`
- `home_team`, `away_team`, `winner`
- `venue`: canonical physical venue
- `source_venue`: original source venue label for auditability
- `attendance`: integer crowd, or null when no crowd was announced
- `attendance_status`: source classification
- `is_covid_affected_season`, `standard_comparison_eligible`

## Attendance rules
- `recorded`: a positive announced attendance.
- `zero_closed_doors_covid`: zero is a genuine attendance value and remains in totals and averages.
- `not_announced_abandoned_no_play`: attendance is unknown (null), not zero; exclude it from attendance totals and averages.
- BBL|10 and BBL|11 are retained in the archive but excluded from Standard analysis by default.

## Canonical venue aliases
The source labels are mapped to 21 physical venue names:
- Adelaide, Adelaide Oval → Adelaide Oval
- Bellerive, Bellerive Oval → Bellerive Oval
- C.ex Coffs International Stadium, Coffs Harbour → Coffs Harbour
- Docklands, Marvel Stadium → Docklands
- ENGIE Stadium, Sydney Showground → Sydney Showground
- Gabba, The Gabba → Gabba
- Geelong, GMHBA Stadium → Geelong
- Manuka, Manuka Oval → Manuka Oval
- All other source labels retain their canonical spelling: Albury, Alice Springs, Cairns, Carrara, Junction Oval, Launceston, MCG, Moe, North Sydney, Perth Stadium, SCG, Stadium Australia, WACA.

The source venue label is preserved separately for traceability.

## Team identity
`Perth Scorchers*` is consolidated into `Perth Scorchers`. The source row is still retained in the workbook; the match identity in the website archive uses the canonical franchise name.

## Home / away / neutral venue relationship
The source's designated Home and Away teams are preserved. They do not, by themselves, prove that a match was played at the home team's regular ground.

The BBL|04 Grand Final (28 January 2015, Perth Scorchers vs Sydney Sixers at Manuka) is explicitly marked neutral based on the user's confirmation. Other matches remain unclassified until a historically verified home-ground reference is established. Do not infer venue relationship solely from the Home/Away columns.

## Current audit
- 684 match rows
- 15 seasons
- 29 distinct source venue labels mapped to 21 canonical venues
- 677 positive crowd values
- 2 genuine zero-crowd matches
- 5 abandoned matches with no announced crowd

## Derived attendance insights
The Insights view calculates comparisons directly from the filtered match archive:
- Day-of-week averages use the local calendar weekday from each match date.
- Weekend means Saturday and Sunday; weekdays means Monday to Friday.
- Finals are identified by the source match type value `Finals`; all other match types are grouped as regular season.
- Every average uses matches with non-null attendance. Genuine closed-door zeroes remain in the denominator; abandoned/no-announced-crowd matches do not.
- The Standard / All seasons / COVID-only selector applies to these comparisons.
- These are descriptive summaries only. They do not establish that a particular day or match type caused a crowd difference.
