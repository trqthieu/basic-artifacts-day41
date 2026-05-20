const fs = require('fs');
const path = require('path');

describe('Build Output Tests', () => {
  const buildDir = path.join(process.cwd(), '.next');

  test('Build output folder exists', () => {
    expect(fs.existsSync(buildDir)).toBe(true);
  });

  test('Build ID file exists', () => {
    const buildIdPath = path.join(buildDir, 'BUILD_ID');
    expect(fs.existsSync(buildIdPath)).toBe(true);
  });

  test('Build has package.json', () => {
    const packagePath = path.join(buildDir, 'package.json');
    expect(fs.existsSync(packagePath)).toBe(true);
  });

  test('Build has static assets', () => {
    const staticPath = path.join(buildDir, 'static');
    expect(fs.existsSync(staticPath)).toBe(true);
  });
});
