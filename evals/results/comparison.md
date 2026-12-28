# Comparison

| | sections | rag |
| --- | --- | --- |
| Runs | 3 | 3 |
| Emails per run | 89 | 89 |
| Fully passed | 88.0% (85.4 to 92.1) | 87.6% (87.6 to 87.6) |
| SectionMatches | 93.3% | 93.6% |
| ActionMatches | 92.5% | 94.3% |
| HasFacts | 90.9% | 91.7% |
| FoundSource | 99.4% | 97.6% |
| Crashed | 0 | 2 |
| Median agent tokens | 7,053 | 4,448 |
| Median seconds | 6.9 | 11.2 |

Failed runs per email:

| Email | sections | rag |
| --- | --- | --- |
| bathroom-shelf | 1/3 SectionMatches, ActionMatches, HasFacts | 2/3 SectionMatches, ActionMatches, HasFacts |
| battery-type | 0/3 | 2/3 crashed |
| cancel-order | 2/3 ActionMatches, HasFacts | 3/3 ActionMatches, HasFacts |
| company-invoice | 3/3 SectionMatches, ActionMatches, HasFacts | 3/3 SectionMatches; SectionMatches, ActionMatches, HasFacts |
| fin-fit-and-shipping | 3/3 ActionMatches, HasFacts | 0/3 |
| german-smell | 2/3 ActionMatches, HasFacts | 1/3 ActionMatches, HasFacts |
| lamp-return-and-warranty | 3/3 SectionMatches; SectionMatches, ActionMatches, HasFacts | 3/3 SectionMatches |
| larger-board-exchange | 1/3 SectionMatches | 1/3 ActionMatches, HasFacts, FoundSource |
| move-shelf-height | 0/3 | 2/3 ActionMatches, HasFacts, FoundSource |
| no-answer-fire-rating | 3/3 SectionMatches | 3/3 SectionMatches |
| one-box-of-c9 | 3/3 ActionMatches, HasFacts | 2/3 ActionMatches, HasFacts |
| pump-missing-no-order | 1/3 SectionMatches | 0/3 |
| pump-warranty-and-parts-shipping | 2/3 ActionMatches, HasFacts | 0/3 |
| return-other-product | 2/3 ActionMatches, HasFacts | 1/3 ActionMatches, HasFacts |
| s3-width | 2/3 SectionMatches | 1/3 SectionMatches |
| s5-box-length | 3/3 SectionMatches; SectionMatches, ActionMatches, HasFacts, FoundSource | 3/3 SectionMatches |
| second-hand | 0/3 | 1/3 ActionMatches, HasFacts, FoundSource |
| wall-anchor-and-tools | 0/3 | 3/3 HasFacts |
| wrong-finish | 1/3 SectionMatches | 2/3 SectionMatches |
