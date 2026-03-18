export interface TestCase {
  Page: string;
  Column: string;
  Item: string;
  Tag: string[];
}

export interface TestData {
  [key: string]: TestCase;
}
