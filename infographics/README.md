# Project infographics

Portrait infographics for five project pages, 120 mm wide so the text stays readable at phone width.

```sh
npm install                       # provides the Figtree font (the Korean letters, Pretendard, are downloaded)
uv run infographics/build.py      # writes PDF, SVG, PNG and alt text to infographics/out
```

Each graphic is drawn in English and in Korean (`-ko`). In `build.py`, `t('English', '한국어')` holds the two texts side by side.

The build also copies each PNG to `src/assets/images/project-*-infographic.png` and `project-*-infographic-ko.png`, which the project pages use.

`data/` holds the plotted values, `build.py` the five layouts and `kit.py` the shared drawing helpers. PDF text stays editable. SVG text is converted to outlines.

## Sources

| Graphic | Claim | Source | Note |
| --- | --- | --- | --- |
| hri | Overlap 51% to 83%, 11 participants | LaserDex paper (10.1061/JCCEE5.CPENG-5715), Results | Published as IoU 0.514 ± 0.270 and 0.830 ± 0.074 |
| hri | Time 105 s to 42 s, individual lines | Same, Fig. 13 | The paper gives no mean times. Points were recovered from the vector figure. They reproduce the published IoU means, SDs and t = −3.35, and t = 9.94 for time. Row numbers do not link overlap to time |
| modular | Cost and shared area of four plans | Crane paper (10.6106/KJCEM.2021.22.1.036), Table 5 and Section 4.3 | 1 − 671.9/719.8 = 7%, 1 − 194.54/269.40 = 28%. The unit weight of 25 metric tons is an assumption of the study |
| smart-safety | 14 interviews | Smart-PPE paper (10.20931/JCS.2024.7.1.019), Table 6 and Section 4.2 | Table 6 prints ease of use as (+) for 13 people, but the text says 92.8% found it lacking and 7.2% were neutral. The graphic follows the text |
| viewpoint | Median minutes and quartiles | Viewpoint comparison paper (10.1016/j.autcon.2025.106053), Fig. 6 | Read from the vector figure, not printed in the text. Significance statements come from Section 5.1 |
| viewpoint | 14 of 20 gave the top score | Same, Section 6.1.1 | |
| viewpoint | F1 0.17, 0.57, 0.63 | Viewpoint learning paper (10.1016/j.aei.2025.103665), Table 2 | Two weighted methods (0.204 and 0.531) are left out |
| work-at-height | 198 of 356 deaths | Ministry of Employment and Labor press release, 30 April 2024 | Accident deaths approved for compensation in 2023, construction only |
| work-at-height | Target speeds, test site, period | SNU CEM project page | Goals, not results |

Drawings are schematic and carry no measured distances.
