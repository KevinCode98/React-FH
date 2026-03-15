import { beforeAll, describe, expect, test } from 'vitest';
import { add, multiply, subtract } from '../../src/helper/math.helper';

describe('math.helper.ts - Two possitive numbers => ', () => {
  let a: number;
  let b: number;
  beforeAll(() => {
    //! 1. Arrange
    a = 20;
    b = 10;
  });

  test('Should add', () => {
    //! 1. Arrange
    const expectedResult = 30;

    //! 2. Act
    const result = add(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });

  test('Should subtract', () => {
    //! 1. Arrange
    const expectedResult = 10;

    //! 2. Act
    const result = subtract(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });

  test('Should multiply', () => {
    //! 1. Arrange
    const expectedResult = 200;

    //! 2. Act
    const result = multiply(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });
});

describe('math.helper.ts - Two negative numbers => ', () => {
  let a: number;
  let b: number;
  beforeAll(() => {
    //! 1. Arrange
    a = -20;
    b = -10;
  });

  test('Should add', () => {
    //! 1. Arrange
    const expectedResult = -30;

    //! 2. Act
    const result = add(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });

  test('Should subtract', () => {
    //! 1. Arrange
    const expectedResult = -10;

    //! 2. Act
    const result = subtract(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });

  test('Should multiply', () => {
    //! 1. Arrange
    const expectedResult = 200;

    //! 2. Act
    const result = multiply(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });
});

describe('math.helper.ts - one positive and one negative numbers => ', () => {
  let a: number;
  let b: number;
  beforeAll(() => {
    //! 1. Arrange
    a = 20;
    b = -10;
  });

  test('Should add', () => {
    //! 1. Arrange
    const expectedResult = 10;

    //! 2. Act
    const result = add(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });

  test('Should subtract', () => {
    //! 1. Arrange
    const expectedResult = 30;

    //! 2. Act
    const result = subtract(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });

  test('Should multiply', () => {
    //! 1. Arrange
    const expectedResult = -200;

    //! 2. Act
    const result = multiply(a, b);

    //! 3. Assert
    expect(result).toEqual(expectedResult);
  });
});
