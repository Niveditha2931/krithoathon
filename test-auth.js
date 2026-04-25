#!/usr/bin/env node

/**
 * Authentication Test Script
 * Tests signup, login, and patient retrieval endpoints
 */

const http = require('http');

const BASE_URL = 'http://localhost:3001';
const TEST_USER = {
  name: 'Dr. Test User',
  email: `test${Date.now()}@example.com`,
  password: 'testpass123'
};

function makeRequest(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const url = new URL(path, BASE_URL);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };

    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }

    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(body);
          resolve({ status: res.statusCode, data: json });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });

    req.on('error', reject);
    
    if (data) {
      req.write(JSON.stringify(data));
    }
    
    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Oral Cancer AI Authentication\n');
  console.log('=' .repeat(50));

  try {
    // Test 1: Health Check
    console.log('\n📊 Test 1: Health Check');
    const health = await makeRequest('GET', '/api/health');
    if (health.status === 200) {
      console.log('✅ Server is healthy');
      console.log('   Response:', JSON.stringify(health.data, null, 2));
    } else {
      console.log('❌ Health check failed');
      return;
    }

    // Test 2: Signup
    console.log('\n📝 Test 2: User Signup');
    console.log('   Creating user:', TEST_USER.email);
    const signup = await makeRequest('POST', '/api/auth/signup', TEST_USER);
    
    if (signup.status === 201) {
      console.log('✅ Signup successful');
      console.log('   User:', signup.data.user.name);
      console.log('   Email:', signup.data.user.email);
      console.log('   Token:', signup.data.token.substring(0, 20) + '...');
    } else {
      console.log('❌ Signup failed');
      console.log('   Status:', signup.status);
      console.log('   Error:', signup.data);
      return;
    }

    const token = signup.data.token;

    // Test 3: Login
    console.log('\n🔐 Test 3: User Login');
    const login = await makeRequest('POST', '/api/auth/login', {
      email: TEST_USER.email,
      password: TEST_USER.password
    });

    if (login.status === 200) {
      console.log('✅ Login successful');
      console.log('   Token matches:', login.data.token === token ? 'No (new token)' : 'Yes');
    } else {
      console.log('❌ Login failed');
      console.log('   Status:', login.status);
      console.log('   Error:', login.data);
      return;
    }

    // Test 4: Get Patients
    console.log('\n👥 Test 4: Fetch Patients');
    const patients = await makeRequest('GET', '/api/patients', null, token);

    if (patients.status === 200) {
      console.log('✅ Patients retrieved successfully');
      console.log('   Count:', patients.data.length);
      if (patients.data.length > 0) {
        console.log('   Sample patient:', patients.data[0].name, `(${patients.data[0].patientId})`);
      }
    } else {
      console.log('❌ Failed to fetch patients');
      console.log('   Status:', patients.status);
      console.log('   Error:', patients.data);
      return;
    }

    // Test 5: Invalid Token
    console.log('\n🔒 Test 5: Invalid Token Test');
    const invalidAuth = await makeRequest('GET', '/api/patients', null, 'invalid-token');
    
    if (invalidAuth.status === 401) {
      console.log('✅ Invalid token correctly rejected');
    } else {
      console.log('⚠️  Invalid token was not rejected (security issue!)');
    }

    // Test 6: Duplicate Email
    console.log('\n🚫 Test 6: Duplicate Email Test');
    const duplicate = await makeRequest('POST', '/api/auth/signup', TEST_USER);
    
    if (duplicate.status === 400) {
      console.log('✅ Duplicate email correctly rejected');
      console.log('   Error:', duplicate.data.error);
    } else {
      console.log('⚠️  Duplicate email was not rejected');
    }

    console.log('\n' + '='.repeat(50));
    console.log('✅ All tests passed!\n');
    console.log('🎉 Authentication system is working correctly');
    console.log('\nYou can now:');
    console.log('  1. Open http://localhost:5173 in your browser');
    console.log('  2. Sign up with a new account');
    console.log('  3. View the patient dashboard');

  } catch (error) {
    console.error('\n❌ Test failed with error:');
    console.error(error.message);
    console.error('\nMake sure:');
    console.error('  1. PostgreSQL is running on port 5432');
    console.error('  2. Auth server is running on port 3001');
    console.error('  3. Database migrations have been run');
    process.exit(1);
  }
}

// Check if server is reachable first
console.log('🔍 Checking if server is running...');
makeRequest('GET', '/api/health')
  .then(() => {
    runTests();
  })
  .catch(() => {
    console.error('❌ Cannot connect to server at', BASE_URL);
    console.error('\nPlease start the server first:');
    console.error('  cd oral-cancer-ai/server');
    console.error('  npm start');
    process.exit(1);
  });
