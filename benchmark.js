const  autocannon = require('autocannon')

// ---------- Helpers ----------
const formatNumber = (num) =>
    typeof num === 'number' ? num.toFixed(2) : num

const divider = () => console.log('-'.repeat(40))

const printHeader = (title) => {
    console.log(`\n🚀 ${title}`)
    console.log('='.repeat(40))
}

const table = (title, data, unit = '') => {
    console.log(`\n📊 ${title}`)
    divider()
    console.log('Metric'.padEnd(20), '|', 'Value'.padStart(15))
    divider()

    Object.entries(data).forEach(([key, value]) => {
        if (typeof value === 'object') return
        console.log(
            key.padEnd(20),
            '|',
            (formatNumber(value) + unit).padStart(15)
        )
    })
}

const percentiles = (title, data, unit = '') => {
    console.log(`\n📈 ${title} Percentiles`)
    divider()
    console.log('Percentile'.padEnd(20), '|', 'Value'.padStart(15))
    divider()

    const p = {
        p1: data.p1,
        p10: data.p10,
        p25: data.p25,
        p50: data.p50,
        p75: data.p75,
        p90: data.p90,
        p99: data.p99,
        p99_9: data.p99_9,
    }

    Object.entries(p).forEach(([key, value]) => {
        console.log(
            key.padEnd(20),
            '|',
            (formatNumber(value) + unit).padStart(15)
        )
    })
}

// ---------- Benchmark Runner ----------
const runTest = async (name, url) => {
    printHeader(name)

    const instance = autocannon({
        url,
        connections: 100,
        duration: 30,
        pipelining: 1,
        headers: {
            'Content-Type': 'application/json',
        },
    })

    autocannon.track(instance, { renderProgressBar: true })

    const result = await instance

    // ---------- Results ----------
    table('Basic Stats', {
        'Total Requests': result['2xx'],
        Errors: result.errors,
        Timeouts: result.timeouts,
        Duration: result.duration,
    })

    table('Latency (ms)', {
        Avg: result.latency.average,
        Min: result.latency.min,
        Max: result.latency.max,
        StdDev: result.latency.stddev,
    }, ' ms')

    percentiles('Latency', result.latency, ' ms')

    table('Requests/sec', {
        Avg: result.requests.average,
        Min: result.requests.min,
        Max: result.requests.max,
        Total: result.requests.total,
    })

    table('Throughput (KB/sec)', {
        Avg: result.throughput.average / 1024,
        Min: result.throughput.min / 1024,
        Max: result.throughput.max / 1024,
        Total: result.throughput.total / 1024,
    })

    return result
}

// ---------- Main ----------
const run = async () => {
    console.log('\n🔥 WARMUP (10s)')
    await autocannon({
        url: 'http://localhost:8000/api/products',
        duration: 10,
        connections: 20,
    })

    console.log('\n✅ Warmup done. Starting benchmarks...\n')

    const noFilter = await runTest(
        'All Products (No Filter)',
        'http://localhost:8000/api/products'
    )

    const withFilter = await runTest(
        'Filtered (Category = Laptops)',
        'http://localhost:8000/api/products?category=Computers'
    )

    // ---------- Comparison ----------
    printHeader('📊 FINAL COMPARISON')

    console.log('Requests/sec:')
    console.log(
        'No Filter  :',
        formatNumber(noFilter.requests.average)
    )
    console.log(
        'With Filter:',
        formatNumber(withFilter.requests.average)
    )

    console.log('\nLatency Avg (ms):')
    console.log(
        'No Filter  :',
        formatNumber(noFilter.latency.average)
    )
    console.log(
        'With Filter:',
        formatNumber(withFilter.latency.average)
    )
}

run()