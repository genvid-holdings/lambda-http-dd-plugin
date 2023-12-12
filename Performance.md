# Performance Results

## Methodology

Example for DD enabled with trace sampling at 10%:

```bash
export DATADOG_API_KEY=xxxxxxxxxxxxxxxxxxxxxxxxx
DD_LAYERS=true DD_ENABLED=true DD_TRACE_SAMPLE_RATE=0.1 npm run deploy
npm run loadtest -- -n 10000 --rps 100
```

Note: a high RPS make the results slower, but more consistent and
likely more similar to production.

## Results

### Bare

    Max requests:        10000
    Target rps:          100
    Concurrent clients:  3532
    Running on cores:    10
    Agent:               none

    Completed requests:  10000
    Total errors:        0
    Total time:          156.384 s
    Mean latency:        27419.1 ms
    Effective rps:       64

    Percentage of requests served within a certain time
    50%      29668 ms
    90%      50820 ms
    95%      53686 ms
    99%      56646 ms
    100%     58828 ms (longest request)

### Only DD Layers

Environment:

    DD_ENABLED: 'false'
    DD_SITE: datadoghq.com
    DD_LOGS_INJECTION: 'false'
    DD_TRACE_ENABLED: 'true'
    DD_ENV: dev
    DD_CAPTURE_LAMBDA_PAYLOAD: 'true'
    DD_LAMBDA_HANDLER: index.handler
    DD_MERGE_XRAY_TRACES: 'false'
    DD_SERVERLESS_LOGS_ENABLED: 'true'
    DD_SERVICE: dd-plugin-http-api
    DD_VERSION: v1.0.0
    DD_TRACE_SAMPLE_RATE: '0'

Layers:

    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Node18-x:102
    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Extension:51

Results:

    Max requests:        10000
    Target rps:          100
    Concurrent clients:  3634
    Running on cores:    10
    Agent:               none

    Completed requests:  10000
    Total errors:        0
    Total time:          164.304 s
    Mean latency:        29154.9 ms
    Effective rps:       61

    Percentage of requests served within a certain time
    50%      29123 ms
    90%      53251 ms
    95%      57498 ms
    99%      64665 ms
    100%     66303 ms (longest request)

### DD Enabled; Trace: 0%

Environment:

    DD_ENABLED: 'true'
    DD_SITE: datadoghq.com
    DD_LOGS_INJECTION: 'false'
    DD_TRACE_ENABLED: 'true'
    DD_ENV: dev
    DD_CAPTURE_LAMBDA_PAYLOAD: 'true'
    DD_LAMBDA_HANDLER: index.handler
    DD_MERGE_XRAY_TRACES: 'false'
    DD_SERVERLESS_LOGS_ENABLED: 'true'
    DD_SERVICE: dd-plugin-http-api
    DD_VERSION: v1.0.0
    DD_TRACE_SAMPLE_RATE: '0'

Layers:

    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Node18-x:102
    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Extension:51

Results:

    Max requests:        10000
    Target rps:          100
    Concurrent clients:  2705
    Running on cores:    10
    Agent:               none

    Completed requests:  10000
    Total errors:        0
    Total time:          144.193 s
    Mean latency:        19192.9 ms
    Effective rps:       69

    Percentage of requests served within a certain time
    50%      18426 ms
    90%      34913 ms
    95%      37552 ms
    99%      44736 ms
    100%     46771 ms (longest request)

### DD Enabled; Trace: 1%

Environment:

    DD_ENABLED: 'true'
    DD_SITE: datadoghq.com
    DD_LOGS_INJECTION: 'false'
    DD_TRACE_ENABLED: 'true'
    DD_ENV: dev
    DD_CAPTURE_LAMBDA_PAYLOAD: 'true'
    DD_LAMBDA_HANDLER: index.handler
    DD_MERGE_XRAY_TRACES: 'false'
    DD_SERVERLESS_LOGS_ENABLED: 'true'
    DD_SERVICE: dd-plugin-http-api
    DD_VERSION: v1.0.0
    DD_TRACE_SAMPLE_RATE: '0.01'

Layers:

    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Node18-x:102
    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Extension:51

Results:

    Max requests:        10000
    Target rps:          100
    Concurrent clients:  3656
    Running on cores:    10
    Agent:               none

    Completed requests:  10000
    Total errors:        0
    Total time:          169.665 s
    Mean latency:        29643.9 ms
    Effective rps:       59

    Percentage of requests served within a certain time
    50%      25229 ms
    90%      55170 ms
    95%      59384 ms
    99%      65654 ms
    100%      69716 ms (longest request)

### DD Enabled; Trace: 10%

Environment:

    DD_ENABLED: 'true'
    DD_SITE: datadoghq.com
    DD_LOGS_INJECTION: 'false'
    DD_TRACE_ENABLED: 'true'
    DD_ENV: dev
    DD_CAPTURE_LAMBDA_PAYLOAD: 'true'
    DD_LAMBDA_HANDLER: index.handler
    DD_MERGE_XRAY_TRACES: 'false'
    DD_SERVERLESS_LOGS_ENABLED: 'true'
    DD_SERVICE: dd-plugin-http-api
    DD_VERSION: v1.0.0
    DD_TRACE_SAMPLE_RATE: '0.1'

Layers:

    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Node18-x:102
    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Extension:51

Results:

    Max requests:        10000
    Target rps:          100
    Concurrent clients:  2959
    Running on cores:    10
    Agent:               none

    Completed requests:  10000
    Total errors:        0
    Total time:          138.71 s
    Mean latency:        22577.2 ms
    Effective rps:       72

    Percentage of requests served within a certain time
    50%      23012 ms
    90%      35879 ms
    95%      36787 ms
    99%      38883 ms
    100%     39729 ms (longest request)

### DD Enabled; Trace: 100%

Environment:

    DD_ENABLED: 'true'
    DD_SITE: datadoghq.com
    DD_LOGS_INJECTION: 'false'
    DD_TRACE_ENABLED: 'true'
    DD_ENV: dev
    DD_CAPTURE_LAMBDA_PAYLOAD: 'true'
    DD_LAMBDA_HANDLER: index.handler
    DD_MERGE_XRAY_TRACES: 'false'
    DD_SERVERLESS_LOGS_ENABLED: 'true'
    DD_SERVICE: dd-plugin-http-api
    DD_VERSION: v1.0.0
    DD_TRACE_SAMPLE_RATE: '1'

Layers:

    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Node18-x:102
    arn:aws:lambda:us-east-1:464622532012:layer:Datadog-Extension:51

Results:

    Max requests:        10000
    Target rps:          100
    Concurrent clients:  388
    Running on cores:    10
    Agent:               none

    Completed requests:  10000
    Total errors:        0
    Total time:          101.247 s
    Mean latency:        885.4 ms
    Effective rps:       99

    Percentage of requests served within a certain time
    50%      561 ms
    90%      2012 ms
    95%      3047 ms
    99%      4506 ms
    100%     7251 ms (longest request)

### Last run (No layer, disabled)

Environment:

    DD_ENABLED: 'false'
    DD_TRACE_SAMPLE_RATE: '0'

Layers:

    None

Results:

    Max requests:        10000
    Target rps:          100
    Concurrent clients:  225
    Running on cores:    10
    Agent:               none

    Completed requests:  10000
    Total errors:        0
    Total time:          100.259 s
    Mean latency:        588.3 ms
    Effective rps:       100

    Percentage of requests served within a certain time
    50%      519 ms
    90%      786 ms
    95%      1105 ms
    99%      2856 ms
    100%     4922 ms (longest request)
