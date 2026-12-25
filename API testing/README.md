# JSONPlaceholder API Testing

This repository contains functional API tests created in Postman and
performance tests created in Apache JMeter for the JSONPlaceholder REST
API.

## Project details

-   **Base URL:** https://jsonplaceholder.typicode.com
-   **Functional testing:** Postman
-   **Performance testing:** Apache JMeter 5.6.3
-   **Java:** Eclipse Temurin JDK 21.0.13.1

## API requests covered

  Request                Method   Endpoint     Expected status
  ---------------------- -------- ------------ -----------------
  Get All Posts          GET      `/posts`     200 OK
  Get Single Post        GET      `/posts/1`   200 OK
  Create New Post        POST     `/posts`     201 Created
  Update Existing Post   PUT      `/posts/1`   200 OK
  Delete Existing Post   DELETE   `/posts/1`   200 OK

## Repository contents

Place the exported files in the repository using a structure similar to
this:

``` text
JSONPlaceholder-API-Testing/
├── postman/
│   ├── JSONPlaceholder_API_Testing.postman_collection.json
│   └── JSONPlaceholder_Environment.postman_environment.json   # Include only if used
├── jmeter/
│   └── JSONPlaceholder_API_Test.jmx
├── reports/
│   ├── JMeter_Summary_Report.csv
│   └── screenshots/
│       ├── JMeter_Summary_Report.png
│       └── JMeter_View_Results.png
└── README.md
```

Rename exported files if necessary so that they match the names above.
If no Postman environment was used, omit the environment file and state
**Postman Environment: Not used** in the submission.

## Running the Postman tests

1.  Open Postman.
2.  Select **Import** and import the JSONPlaceholder collection from the
    `postman/` folder.
3.  If an environment file is included, import it and select that
    environment.
4.  Open the collection and run the requests using the Collection
    Runner.
5.  Review the test results in Postman.

The final recorded functional test execution had **31 of 31 assertions
passing** across the five requests.

## Running the JMeter test

### Prerequisites

-   Java JDK installed and available through `JAVA_HOME` or the system
    `PATH`.
-   Apache JMeter 5.6.3 installed.

### Steps

1.  Open Apache JMeter.
2.  Select **File → Open**.
3.  Open `jmeter/JSONPlaceholder_API_Test.jmx`.
4.  Confirm the Thread Group configuration:
    -   Number of Threads (users): **10**
    -   Ramp-up period: **5 seconds**
    -   Loop Count: **5**
5.  Confirm that the five HTTP Request samplers are enabled:
    -   Get All Posts
    -   Get Single Post
    -   Create New Post
    -   Update Existing Post
    -   Delete Existing Post
6.  Clear previous results using **Run → Clear All**.
7.  Save the test plan, then click **Start**.
8.  Open the Summary Report listener and review the results.

With five enabled samplers, 10 users, and 5 loops, the expected total is
**250 samples** (50 per sampler).

## Recorded JMeter results

  Sampler                  Samples   Average (ms)   Min (ms)    Max (ms)    Error %
  ---------------------- --------- -------------- ---------- ----------- ----------
  Get All Posts                 50             95         13         623       0.00
  Get Single Post               50             56          9         255       0.00
  Create New Post               50            370        211         847       0.00
  Update Existing Post          50            472        233       1,035       0.00
  Delete Existing Post          50            313        210         516       0.00
  **TOTAL**                **250**        **261**      **9**   **1,035**   **0.00**

-   **Aggregate throughput:** approximately 24.861 requests/second.
-   **Overall average response time:** 261 ms.
-   **Recorded error rate:** 0.00%.

The CSV report and screenshots in `reports/` should be used as
supporting evidence for these results.

## Notes and limitations

JSONPlaceholder is a public demo API. POST, PUT, and DELETE requests
simulate write operations; changes are not persistently stored. Response
times may vary with network conditions and service load. These results
describe the recorded workload only and do not establish maximum
capacity or production scalability.

## Submission checklist

-   [ ] Postman Collection JSON exported and committed.
-   [ ] Postman Environment JSON included only if an environment was
    used.
-   [ ] JMeter `.jmx` test plan committed.
-   [ ] JMeter Summary Report CSV committed.
-   [ ] JMeter result screenshots added.
-   [ ] README.md committed.
-   [ ] Repository pushed to GitHub and the repository URL submitted.
