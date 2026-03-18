import { test, expect } from '@playwright/test';
import { TestDataParser } from './utils/TestDataParser.js';
import { AsanaHomePage, ProjectsPage, type Column, type Ticket } from './pages/index.js';

// Load test data from JSON file
const testData = TestDataParser.loadTestData('./tests/fixtures/testCases.json');

// Get all test case names
const testCaseNames = TestDataParser.getTestCaseNames(testData);

/*I bulk commented out this test as it wasnt asked for, but i used it while in progres to make sure i didnt muck up the test case json parsing
// Dynamically create tests from JSON data
testCaseNames.forEach((testName) => {
  test(`${testName} - Verify test case data`, async () => {
    const testCase = TestDataParser.getTestCase(testData, testName);

    // Verify test case structure
    expect(testCase.Page).toBeDefined();
    expect(testCase.Column).toBeDefined();
    expect(testCase.Item).toBeDefined();
    expect(testCase.Tag).toBeDefined();
    expect(testCase.Tag.length).toBeGreaterThan(0);

    console.log(`
      Test Case: ${testName}
      Page: ${testCase.Page}
      Column: ${testCase.Column}
      Item: ${testCase.Item}
      Tags: ${testCase.Tag.join(', ')}
    `);
  });
});
*/

/**
 * Comprehensive end-to-end test that validates each test case by:
 * 1. Navigating to AsanaHomePage and performing login
 * 2. Parsing the ProjectsPage to extract columns and tickets
 * 3. Verifying the test case item exists in the specified column
 * 4. Verifying all expected tags exist under that item
 */
//I'm leaving a decent amount of console output in here as it was very useful while building tests, and if anything breaks in the future this will immediately point us to what broke
testCaseNames.forEach((testName) => {
  test(`${testName} - Ticket content validation`, async ({ page }) => {
    // Get the test case from the JSON data
    const testCase = TestDataParser.getTestCase(testData, testName);

    // Step 1: Navigate to homepage and complete login process
    const homePage = new AsanaHomePage(page);
    await homePage.navigateToHomepage();
    
    await homePage.completeLoginProcess(); 
    //wait for the next page to fully load   
    const h1 = page.getByRole('heading', { level: 1, name: /Web Application/i });
    await expect(h1).toBeVisible();
    // Step 2: Initialize ProjectsPage and parse columns
    const projectsPage = new ProjectsPage(page);
    await projectsPage.clickButtonByName(testCase.Page);
    const columns = await projectsPage.parsePageColumns();

    console.log(`
      ═════════════════════════════════════
      Test Case: ${testName}
      Expected Page: ${testCase.Page}
      Expected Column: ${testCase.Column}
      Expected Item: ${testCase.Item}
      Expected Tags: ${testCase.Tag.join(', ')}
      ═════════════════════════════════════
    `);

    // Step 3: Find the column matching the test case
    const matchingColumn = columns.find(col =>
      col.name.includes(testCase.Column)
    );
    expect(matchingColumn).toBeDefined();
    expect(matchingColumn?.name).toContain(testCase.Column);
    console.log(`✓ Found column: "${matchingColumn?.name}"`);

    // Step 4: Verify the item exists in the column
    console.log(`\n📋 Looking for ticket: "${testCase.Item}"`);
    console.log(`📍 Available tickets in column "${matchingColumn?.name}":`);
    matchingColumn?.tickets.forEach((ticket, index) => {
      console.log(`   [${index + 1}] "${ticket.Item}"`);
    });
    
    const matchingTicket = matchingColumn?.tickets.find(ticket => {
      const isMatch = ticket.Item.includes(testCase.Item);
      console.log(`   Comparing: "${ticket.Item}" with "${testCase.Item}" => ${isMatch ? '✓ MATCH' : '✗ no match'}`);
      return isMatch;
    });
    expect(matchingTicket).toBeDefined();
    expect(matchingTicket?.Item).toContain(testCase.Item);
    console.log(`✓ Found item: "${matchingTicket?.Item}"`);

    // Step 5: Verify all expected tags exist on the item
    expect(matchingTicket?.Tag).toBeDefined();
    for (const expectedTag of testCase.Tag) {
      const tagExists = matchingTicket?.Tag.some(tag =>
        tag.includes(expectedTag)
      );
      expect(tagExists).toBeTruthy();
      console.log(`✓ Found tag: "${expectedTag}"`);
    }

    console.log(`
      ═════════════════════════════════════
      ✓ All validations passed for ${testName}
      ═════════════════════════════════════
    `);
  });
});



