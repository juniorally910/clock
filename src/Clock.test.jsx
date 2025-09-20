import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react';
import Clock from './Clock';

test('timer pauses when start_stop is clicked', async () => {
  const { getByTestId } = render(<Clock />);
  const startStopButton = getByTestId('start_stop');

  fireEvent.click(startStopButton);
  await waitFor(() => expect(getByTestId('timer')).toHaveTextContent('25:00'));

  fireEvent.click(startStopButton);
  await waitFor(() => expect(getByTestId('timer')).toHaveTextContent('25:00'));
});

test('timer resumes from paused time when start_stop is clicked again', async () => {
  const { getByTestId } = render(<Clock />);
  const startStopButton = getByTestId('start_stop');

  fireEvent.click(startStopButton);
  await waitFor(() => expect(getByTestId('timer')).toHaveTextContent('25:00'));

  fireEvent.click(startStopButton);
  await waitFor(() => expect(getByTestId('timer')).toHaveTextContent('25:00'));

  fireEvent.click(startStopButton);
  await waitFor(() => expect(getByTestId('timer')).not.toHaveTextContent('25:00'));
});