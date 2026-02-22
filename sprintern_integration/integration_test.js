import { fileURLToPath } from 'url';
import { dirname } from 'path';

// ANSI colors for output
const colors = {
    reset: "\x1b[0m",
    green: "\x1b[32m",
    red: "\x1b[31m",
    yellow: "\x1b[33m",
    blue: "\x1b[34m",
    bold: "\x1b[1m"
};

const LOG_PREFIX = `${colors.blue}[Integration Test]${colors.reset}`;

async function checkEndpoint(name, url, expectedStatus = 200, isJson = true) {
    console.log(`${LOG_PREFIX} Checking ${name} at ${url}...`);
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000);

        const res = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);

        console.log(`  ${colors.bold}Status:${colors.reset} ${res.status}`);

        let data;
        const contentType = res.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
            data = await res.json();
        } else {
            data = await res.text();
        }

        if (res.status === expectedStatus) {
            console.log(`  ${colors.green}✔ Success${colors.reset}`);
            return { success: true, data };
        } else {
            console.log(`  ${colors.red}✘ Failed${colors.reset} (Expected ${expectedStatus}, got ${res.status})`);
            if (isJson && data) console.log(`  Error Details:`, JSON.stringify(data, null, 2));
            return { success: false, data, status: res.status };
        }

    } catch (err) {
        console.log(`  ${colors.red}✘ Connection Error${colors.reset}: ${err.message}`);
        return { success: false, error: err };
    }
}

async function runTests() {
    console.log(`\n${colors.bold}=== Starting Sprintern Integration Check ===${colors.reset}\n`);

    // 1. Check Backend Health
    const backendHealth = await checkEndpoint("Backend Root", "http://localhost:3000/");

    // 2. Check Backend API (Direct)
    const backendApi = await checkEndpoint("Backend API (Direct)", "http://localhost:3000/api/courses", 200);

    // 3. Check Frontend Health
    const frontendHealth = await checkEndpoint("Frontend Root", "http://localhost:5173/");

    // 4. Check Frontend Proxy to API
    // If Vite proxy is working, this should return JSON from backend. 
    // If not, it typically returns the HTML index page (200 OK) but fails JSON parsing or content check.
    const frontendProxy = await checkEndpoint("Frontend API Proxy", "http://localhost:5173/api/courses", 200);

    console.log(`\n${colors.bold}=== Summary ===${colors.reset}`);

    let issues = [];

    if (!backendHealth.success) issues.push("Backend server is not reachable at port 3000.");

    if (backendHealth.success && !backendApi.success) {
        if (backendApi.status === 500 || (backendApi.data && backendApi.data.error)) {
            issues.push("Backend is running but API returned error. Likely Database connection failure.");
        } else {
            issues.push("Backend API endpoint is failing.");
        }
    }

    if (!frontendHealth.success) issues.push("Frontend server is not reachable at port 5173.");

    if (frontendProxy.success && typeof frontendProxy.data === 'string' && frontendProxy.data.trim().startsWith('<!doctype html>')) {
        issues.push("Frontend Proxy Failed: Request to /api/courses returned HTML. Vite proxy is likely missing.");
    } else if (!frontendProxy.success) {
        issues.push("Frontend Proxy Failed: Unable to fetch /api/courses via frontend.");
    }

    if (issues.length === 0) {
        console.log(`${colors.green}✔ All integration checks passed!${colors.reset}`);
    } else {
        console.log(`${colors.red}Found ${issues.length} Issues:${colors.reset}`);
        issues.forEach(issue => console.log(`- ${issue}`));

        console.log(`\n${colors.yellow}Suggested Fixes:${colors.reset}`);
        if (issues.some(i => i.includes("Database"))) {
            console.log("1. Check 'backend/.env'. 'DATABASE_URL' uses 'db' host (Docker). Change to 'localhost' for local 'npm run dev'.");
        }
        if (issues.some(i => i.includes("Proxy"))) {
            console.log("2. Check 'frontend/vite.config.ts'. Ensure 'server.proxy' routes '/api' to 'http://localhost:3000'.");
        }
    }
}

runTests();
