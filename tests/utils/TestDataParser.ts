import { readFileSync } from 'fs';
import { resolve } from 'path';
import type { TestData, TestCase } from '../types/index.js';

/**
 * Service to parse and manage test case data from JSON files
 */
export class TestDataParser {
  /**
   * Load test data from a JSON file
   * @param filePath - Path to the JSON file
   * @returns Parsed test data
   */
  static loadTestData(filePath: string): TestData {
    try {
      const absolutePath = resolve(filePath);
      const fileContent = readFileSync(absolutePath, 'utf-8');
      const data = JSON.parse(fileContent) as TestData;
      return data;
    } catch (error) {
      throw new Error(`Failed to load test data from ${filePath}: ${error}`);
    }
  }

  /**
   * Get a single test case by name
   * @param testData - The loaded test data object
   * @param testName - The name of the test case to retrieve
   * @returns The test case object
   */
  static getTestCase(testData: TestData, testName: string): TestCase {
    const testCase = testData[testName];
    if (!testCase) {
      throw new Error(`Test case "${testName}" not found.`);
    }
    return testCase;
  }

  /**
   * Get all test case names
   * @param testData - The loaded test data object
   * @returns Array of test case names
   */
  static getTestCaseNames(testData: TestData): string[] {
    return Object.keys(testData);
  }

  /**
   * Filter test cases by a field and value
   * @param testData - The loaded test data object
   * @param field - The field to filter by (e.g., 'Column')
   * @param value - The value to match
   * @returns Array of {name, testCase} objects
   */
  static filterTestCases(testData: TestData, field: keyof TestCase, value: string) {
    return Object.entries(testData)
      .filter(([_, testCase]) => testCase[field] === value)
      .map(([name, testCase]) => ({ name, testCase }));
  }
}
