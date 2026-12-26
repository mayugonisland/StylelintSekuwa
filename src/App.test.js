// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders StylelintSekuwa title', () => {
    render(<App />);
    const titleElement = screen.getByText(/StylelintSekuwa/i);
    expect(titleElement).toBeInTheDocument();
});
