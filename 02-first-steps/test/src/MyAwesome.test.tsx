import { describe, test } from 'vitest';
import { render, screen } from '@testing-library/react';

import { MyAwesomeApp } from '../../src/MyAwesomeApp';

describe('MyAwesomeApp', () => {
  test('should render firstName and lastName', () => {
    render(<MyAwesomeApp />);

    screen.debug();
  });
});
